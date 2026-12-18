import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Product } from "./product.entity";
import { GroupOptions } from "./group-options.entity";

@Entity("product_group")
export class ProductGroup extends BaseEntity {
    @ManyToOne(() => Product, (product) => product.productGroup)
    @JoinTable({ name: "productId" })
    product!: Product

    @ManyToOne(() => GroupOptions, (group) => group.productGroups)
    @JoinTable({ name: "groupOptionId" })
    groupOption!: GroupOptions

    @Column({
        name: "min_selection",
        type: "integer",
        nullable: true
    })
    minSelection?: number

    @Column({
        name: "max_selection",
        type: "integer",
        nullable: true
    })
    maxSelection?: number

    @Column({
        name: "repeat_value",
        type: "boolean",
        default: false
    })
    repeatValue!: boolean

    @Column({
        name: "clave",
        type: "varchar",
        nullable: false
    })
    clave!: string

}