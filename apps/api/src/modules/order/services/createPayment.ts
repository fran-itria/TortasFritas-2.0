import { EntityManager } from "typeorm";
import { Payment } from "../entities/payment.entity";
import { Order } from "../entities/order.entity";


export const createPayment = async (
    order: Order,
    manager: EntityManager
): Promise<void> => {
    await manager.save(manager.create(
        Payment,
        {
            order: { id: order.id },
            amount: order.total,
            method: order.paymentMethod,
            state: order.paymentState
        }
    ))
}