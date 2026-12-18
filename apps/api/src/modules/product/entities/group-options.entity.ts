import { Column, Entity, ManyToMany, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Option } from "./option.entity";
import { ProductGroup } from "./product-group.entity";

@Entity("group_options")
export class GroupOptions extends BaseEntity {
    @Column({
        name: "name",
        type: "varchar"
    })
    name!: string

    @Column({
        name: "title",
        type: "varchar"
    })
    title!: string

    @OneToMany(() => Option, (option) => option.groupOption, { cascade: true })
    options!: Option[]

    @OneToMany(() => ProductGroup, (productGroup) => productGroup.groupOption)
    productGroups!: ProductGroup[]
}