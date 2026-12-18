import { Column, Entity, JoinColumn, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Product } from "./product.entity";

@Entity("product_image")
export class ProductImage extends BaseEntity {
    @OneToMany(() => Product, (product) => product.images, { cascade: true })
    @JoinColumn({ name: "productId" })
    product!: Product

    @Column({
        name: "url",
        type: "varchar"
    })
    url!: string
}