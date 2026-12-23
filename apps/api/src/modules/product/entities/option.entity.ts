import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { GroupOptions } from "./group-options.entity";
import { OrderItemOption } from "../../order/entities/order-item-option.entity";

@Entity("option")
export class Option extends BaseEntity {
    @ManyToOne(() => GroupOptions, (group) => group.options, { onDelete: "CASCADE" })
    @JoinColumn({ name: "groupOptionsId" })
    groupOption!: GroupOptions

    @OneToMany(() => OrderItemOption, (itemOption) => itemOption.option)
    orderItemOptions!: OrderItemOption[]

    @Column({
        name: "name",
        type: "varchar"
    })
    name!: string

    @Column({
        name: "aditional_price",
        type: "integer",
        nullable: true
    })
    aditionalPrice?: number

    @Column({
        name: "active",
        type: "boolean",
        default: true
    })
    active!: boolean

    @Column({
        name: "stock",
        type: "integer",
        nullable: true
    })
    stock?: number

    // Cuánto descuenta esta opción de Product.stock (null = no descuenta por opción)
    @Column({
        name: "stock_units",
        type: "integer",
        nullable: true
    })
    stockUnits?: number
}