import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { User } from "../../users/entity/user.entity";
import { BaseEntity } from "../../../common/entities/baseEntity";


@Entity("address")
export class Address extends BaseEntity {
    @ManyToOne(() => User, (user) => user.addresses, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "userId" })
    user!: User

    @Column({
        type: "varchar",
        name: "alias",
        nullable: true
    })
    alias?: string

    @Column({
        type: "varchar",
        name: "street",
        nullable: false
    })
    street!: string

    @Column({
        type: "integer",
        name: "number",
        nullable: false
    })
    number!: number

    @Column({
        type: "varchar",
        name: "piso_depto",
        nullable: true
    })
    piso_depto?: string

    @Column({
        type: "varchar",
        name: "references",
        nullable: true
    })
    references?: string

    @Column({
        type: "varchar",
        name: "lat",
        nullable: true
    })
    lat?: string

    @Column({
        type: "varchar",
        name: "lng",
        nullable: true
    })
    lng?: string

    @Column({
        type: "boolean",
        name: "predeterminada",
        default: false
    })
    predeterminada!: boolean

}