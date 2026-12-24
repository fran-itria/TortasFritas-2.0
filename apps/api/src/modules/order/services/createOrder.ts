import { EntityManager } from "typeorm";
import { DeliveryMethod, OrderState } from "@delivery/shared";
import { CreateOrderDto } from "../dto/create-order.dto";
import { Order } from "../entities/order.entity";
import { OrderItem } from "../entities/order-item.entity";
import { OrderItemOption } from "../entities/order-item-option.entity";
import { OrderStateHistory } from "../entities/order-state-history.entity";
import { ConfigurationShop } from "../../configurationShop/entity/configurationShop.entity";
import { User } from "../../users/entity/user.entity";
import { calculateSubtotal, OrderLine } from "./buildItems";


export const createOrder = async (
    lines: OrderLine[],
    data: CreateOrderDto,
    manager: EntityManager,
    user?: User
) => {
    const { products, ...orderData } = data
    const subtotal = calculateSubtotal(lines)
    const deliveredCost = await getDeliveredCost(data.deliveredMethod, manager)

    const order = await manager.save(
        manager.create(Order, {
            ...orderData,
            client_name: data.client_name || user?.name,
            client_lastname: data.client_lastname || user?.last_name,
            user: user ? { id: user.id } : null,
            subtotal,
            deliveredCost,
            total: subtotal + deliveredCost
        })
    )

    await manager.save(
        manager.create(OrderStateHistory, {
            order: { id: order.id },
            newState: OrderState.PENDING
        })
    )

    await createOrderItems(lines, order.id, manager)

    return order
}

const getDeliveredCost = async (method: DeliveryMethod, manager: EntityManager) => {
    if (method != DeliveryMethod.DELIVERY) return 0
    const [configuration] = await manager.find(ConfigurationShop, { take: 1 })
    return configuration?.costo_envio ?? 0
}

const createOrderItems = async (
    lines: OrderLine[],
    orderId: string,
    manager: EntityManager
) => {
    for (const { product, quantity, options } of lines) {
        const item = await manager.save(
            manager.create(OrderItem, {
                order: { id: orderId },
                product: { id: product.id },
                price: product.basePrice,
                quantity,
                productName: product.name,
            })
        )

        await manager.save(
            options.map(({ option, groupName, quantity }) =>
                manager.create(OrderItemOption, {
                    option: { id: option.id },
                    item: { id: item.id },
                    aditionalPrice: option.aditionalPrice ?? 0,
                    optionName: option.name,
                    quantity,
                    groupName
                })
            )
        )
    }
}
