import { Column, Entity } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";

@Entity("category")
export class Category extends BaseEntity {
    @Column({
        name: "name",
        type: "varchar"
    })
    name!: string

    @Column({
        name: "active",
        type: "bool"
    })
    active!: boolean

}
