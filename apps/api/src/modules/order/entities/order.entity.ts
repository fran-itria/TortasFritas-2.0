import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { User } from "../../users/entity/user.entity";
import { DeliveryMethod, OrderState, PaymentMethod, PaymentState } from "@delivery/shared"
import { OrderItem } from "./order-item.entity";
import { Payment } from "./payment.entity";
import { OrderStateHistory } from "./order-state-history.entity";

@Entity("orders")
export class Order extends BaseEntity {
    @Column({
        type: "integer",
        generated: "increment",
        unique: true
    })
    number!: number

    @Column({
        name: "direction",
        type: "varchar",
        nullable: true
    })
    direction?: string

    @Column({
        name: "lat",
        type: "varchar",
        nullable: true
    })
    lat?: string

    @Column({
        name: "lng",
        type: "varchar",
        nullable: true
    })
    lng?: string

    @Column({
        name: "references",
        type: "varchar",
        nullable: true
    })
    references?: string

    @Column({
        name: "state",
        type: "enum",
        enum: OrderState,
        default: OrderState.PENDING
    })
    state?: OrderState

    @Column({
        name: "subtotal",
        type: "integer"
    })
    subtotal!: number

    @Column({
        name: "total",
        type: "integer"
    })
    total!: number

    @Column({
        name: "delivered_cost",
        type: "integer"
    })
    deliveredCost!: number

    @Column({
        name: "delivered_method",
        type: "enum",
        enum: DeliveryMethod,
        default: DeliveryMethod.PICKUP
    })
    deliveredMethod!: DeliveryMethod

    @Column({
        name: "client_name",
        type: "varchar",
        nullable: false
    })
    client_name!: string

    @Column({
        name: "client_lastname",
        type: "varchar",
        nullable: false
    })
    client_lastname!: string

    @Column({
        name: "client_phone",
        type: "varchar",
        nullable: false
    })
    client_phone!: string

    @Column({
        name: "discount",
        type: "integer",
        nullable: true
    })
    discount?: number

    @Column({
        name: "payment_method",
        type: "enum",
        enum: PaymentMethod,
    })
    paymentMethod?: PaymentMethod

    @Column({
        name: "payment_state",
        type: "enum",
        enum: PaymentState,
        default: PaymentState.PENDING
    })
    paymentState?: PaymentState

    @Column({
        name: "client_notes",
        type: "varchar",
        nullable: true
    })
    clientNotes?: string

    @Column({
        name: "reason_rejected",
        type: "varchar",
        nullable: true
    })
    reasonRejected?: string

    @Column({
        name: "delivered_at",
        type: "timestamptz",
        nullable: true
    })
    deliveredAt?: Date

    @ManyToOne(() => User, (user) => user.orders, {
        nullable: true,
        onDelete: "SET NULL"
    })
    @JoinColumn({ name: "userId" })
    user?: User | null

    @OneToMany(() => OrderItem, (item) => item.order)
    items!: OrderItem[]

    @OneToMany(() => Payment, (payment) => payment.order)
    payments!: Payment[]

    @OneToMany(() => OrderStateHistory, (history) => history.order)
    stateHistory!: OrderStateHistory[]

    // Cuando se cree el cupón, hacer la relación
}
