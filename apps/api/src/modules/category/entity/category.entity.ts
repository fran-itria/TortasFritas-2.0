import { Column, Entity, ManyToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Product } from "../../product/entities/product.entity";

@Entity("category")
export class Category extends BaseEntity {
    @Column({
        name: "name",
        type: "varchar"
    })
    name!: string

    @Column({
        name: "active",
        type: "bool",
        default: "true"
    })
    active!: boolean

    @ManyToMany(() => Product, (product) => product.categories)
    products!: Product[]

}
