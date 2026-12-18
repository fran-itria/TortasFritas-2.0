import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { OrderState } from "@delivery/shared";
import { Order } from "./order.entity";
import { User } from "../../users/entity/user.entity";

@Entity("order_state_history")
export class OrderStateHistory extends BaseEntity {
    @ManyToOne(() => Order, (order) => order.stateHistory, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "orderId" })
    order!: Order

    @Column({
        name: "previous_state",
        type: "enum",
        enum: OrderState,
        nullable: true
    })
    previousState?: OrderState | null

    @Column({
        name: "new_state",
        type: "enum",
        enum: OrderState
    })
    newState!: OrderState

    // Vacío = cambio hecho por el sistema
    @ManyToOne(() => User, {
        nullable: true,
        onDelete: "SET NULL"
    })
    @JoinColumn({ name: "userId" })
    user?: User | null
}
