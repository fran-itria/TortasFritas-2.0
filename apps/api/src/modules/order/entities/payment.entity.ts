import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Order } from "./order.entity";
import { PaymentMethod, PaymentState } from "@delivery/shared";
import { User } from "../../users/entity/user.entity";

@Entity("payment")
export class Payment extends BaseEntity {
    @ManyToOne(() => Order, (order) => order.payments, { onDelete: "CASCADE" })
    @JoinColumn({ name: "orderId" })
    order!: Order

    @ManyToOne(() => User, (user) => user.payments)
    @JoinColumn({ name: "verifiedBy" })
    verifiedBy!: User

    @Column({
        name: "method",
        type: "enum",
        enum: PaymentMethod
    })
    method!: PaymentMethod

    @Column({
        name: "state",
        type: "enum",
        enum: PaymentState
    })
    state!: PaymentState

    @Column({
        name: "mp_preference",
        type: "varchar",
        nullable: true
    })
    mpPreference?: string

    @Column({
        name: "mp_payment_id",
        type: "varchar",
        nullable: true,
        unique: true
    })
    mpPaymentId?: string

    @Column({
        name: "amount",
        type: "integer",
    })
    amount!: number
}