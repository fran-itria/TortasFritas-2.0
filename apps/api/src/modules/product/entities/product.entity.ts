import { Column, Entity, JoinTable, ManyToMany, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Category } from "../../category/entity/category.entity";
import { ProductImage } from "./product-image.entity";
import { ProductGroup } from "./product-group.entity";
import { OrderItem } from "../../order/entities/order-item.entity";

@Entity("product")
export class Product extends BaseEntity {
    @ManyToMany(() => Category, (category) => category.products)
    @JoinTable()
    categories!: Category[]

    @OneToMany(() => ProductGroup, (group) => group.product)
    productGroup!: ProductGroup[]

    @OneToMany(() => ProductImage, (image) => image.product)
    images!: ProductImage[]

    @OneToMany(() => OrderItem, (item) => item.product)
    items!: OrderItem[]

    @Column({
        name: "name",
        type: "varchar",
        nullable: false
    })
    name!: string

    @Column({
        name: "description",
        type: "varchar",
        nullable: true
    })
    description?: string

    @Column({
        name: "base_price",
        type: "integer",
        nullable: false
    })
    basePrice!: number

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

    // Horas de anticipación necesarias para pedirlo
    @Column({
        name: "preparation_hours",
        type: "integer",
        default: 0
    })
    preparationHours!: number

}
