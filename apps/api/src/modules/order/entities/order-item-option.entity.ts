import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { OrderItem } from "./order-item.entity";
import { Option } from "../../product/entities/option.entity";

@Entity("order_item_option")
export class OrderItemOption extends BaseEntity {
    @ManyToOne(() => OrderItem, (item) => item.options, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "itemId" })
    item!: OrderItem

    @ManyToOne(() => Option, (option) => option.orderItemOptions, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "optionId" })
    option!: Option

    @Column({
        name: "group_name",
        type: "varchar"
    })
    groupName!: string

    @Column({
        name: "option_name",
        type: "varchar"
    })
    optionName!: string

    @Column({
        name: "aditional_price",
        type: "integer"
    })
    aditionalPrice!: number

    @Column({
        name: "quantity",
        type: "integer",
        default: 1
    })
    quantity!: number
}
