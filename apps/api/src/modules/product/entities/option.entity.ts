import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { GroupOptions } from "./group-options.entity";

@Entity("option")
export class Option extends BaseEntity {
    @ManyToOne(() => GroupOptions, (group) => group.options, { onDelete: "CASCADE" })
    @JoinColumn({ name: "groupOptionsId" })
    groupOption!: GroupOptions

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
}