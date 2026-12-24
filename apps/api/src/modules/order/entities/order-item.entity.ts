import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";
import { Order } from "./order.entity";
import { Product } from "../../product/entities/product.entity";
import { OrderItemOption } from "./order-item-option.entity";
import { BaseEntity } from "../../../common/entities/baseEntity";


@Entity("order_item")
export class OrderItem extends BaseEntity {
    @ManyToOne(() => Order, (order) => order.items, { onDelete: "CASCADE" })
    @JoinColumn({ name: "orderId" })
    order!: Order

    @ManyToOne(() => Product, (product) => product.items)
    @JoinColumn({ name: "productId" })
    product!: Product

    @OneToMany(() => OrderItemOption, (itemOption) => itemOption.item)
    options!: OrderItemOption[]

    @Column({
        name: "product_name",
        type: "varchar"
    })
    productName!: string

    @Column({
        name: "price",
        type: "integer"
    })
    price!: number

    @Column({
        name: "quantity",
        type: "integer"
    })
    quantity!: number

    // Es regalo 
    @Column({
        name: "is_gift",
        type: "boolean",
        default: false
    })
    isGift!: boolean
}