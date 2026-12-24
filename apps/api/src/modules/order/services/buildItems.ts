import { BadRequestException } from "@nestjs/common";
import { CreateOrderDto } from "../dto/create-order.dto";
import { Product } from "../../product/entities/product.entity";
import { Option } from "../../product/entities/option.entity";

export interface OrderLine {
    product: Product
    quantity: number
    // quantity es por cada unidad del producto
    options: { option: Option, groupName: string, quantity: number }[]
}

// Cruza lo que pidió el cliente con la base y valida las opciones elegidas
export const buildItems = (
    products: CreateOrderDto["products"],
    productsDb: Product[]
): OrderLine[] => {
    const productsById = new Map(productsDb.map(p => [p.id, p]))

    return products.map(({ productId, quantity, options = [] }) => {
        const product = productsById.get(productId)!
        const groups = product.productGroup.filter(g => g.groupOption)

        const lineOptions = options.map(selected => {
            for (const { groupOption } of groups) {
                const option = groupOption.options.find(o => o.id == selected.id && o.active)
                if (option) return { option, groupName: groupOption.name, quantity: selected.quantity }
            }
            throw new BadRequestException(`Una de las opciones elegidas no está disponible para ${product.name}`)
        })

        for (const { groupOption, minSelection, maxSelection } of groups) {
            const ids = new Set(groupOption.options.map(o => o.id))
            const selected = lineOptions
                .filter(o => ids.has(o.option.id))
                .reduce((sum, o) => sum + o.quantity, 0)

            if (minSelection != null && selected < minSelection)
                throw new BadRequestException(`${product.name}: elegí al menos ${minSelection} en ${groupOption.title}`)
            if (maxSelection != null && selected > maxSelection)
                throw new BadRequestException(`${product.name}: elegí como máximo ${maxSelection} en ${groupOption.title}`)
        }

        return { product, quantity, options: lineOptions }
    })
}

// (precio base + adicionales) * cantidad
export const calculateSubtotal = (lines: OrderLine[]) =>
    lines.reduce((total, { product, quantity, options }) => {
        const additional = options.reduce((sum, o) => sum + (o.option.aditionalPrice ?? 0) * o.quantity, 0)
        return total + (product.basePrice + additional) * quantity
    }, 0)
