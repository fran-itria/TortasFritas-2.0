import { EntityManager, In } from "typeorm";
import { CreateOrderDto } from "../dto/create-order.dto";
import { Product } from "../../product/entities/product.entity";
import { BadRequestException, NotFoundException } from "@nestjs/common";


export const validateProducts = async (
    { products, deliveredAt }: Pick<CreateOrderDto, "products" | "deliveredAt">,
    manager: EntityManager
) => {
    const productsId = products.map(p => p.productId)
    const uniqueIds = [...new Set(productsId)]
    const productsDb = await manager.find(Product, {
        where: {
            id: In(uniqueIds)
        },
        relations: {
            productGroup: {
                groupOption: {
                    options: true
                }
            }
        }
    })

    if (uniqueIds.length != productsDb.length) {
        const found = new Set(productsDb.map(p => p.id))
        const missing = uniqueIds.filter(id => !found.has(id))
        throw new NotFoundException(`Productos no encontrados: ${missing.join(', ')}`)
    }

    const inactive = productsDb.filter(p => !p.active)
    if (inactive.length > 0) {
        throw new BadRequestException(`Productos no disponibles: ${inactive.map(p => p.name).join(', ')}`)
    }

    // Sin fecha de entrega, el pedido es para ahora (0 horas de anticipación)
    const now = Date.now()
    const deliveryTime = deliveredAt?.getTime() ?? now
    const availableHours = (deliveryTime - now) / (1000 * 60 * 60)

    if (availableHours < 0) {
        throw new BadRequestException("La fecha de entrega no puede ser anterior a la actual")
    }

    const notAvailable = productsDb.filter(p => p.preparationHours > availableHours)
    if (notAvailable.length > 0) {
        const detail = notAvailable.map(p => `${p.name} (${p.preparationHours} hs)`).join(', ')
        throw new BadRequestException(`No hay tiempo suficiente para preparar: ${detail}`)
    }

    return productsDb
}