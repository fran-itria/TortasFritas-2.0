import { Column, Entity, OneToMany } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";
import { Role } from "@delivery/shared";
import { Address } from "../../address/entity/address.entity";
import { Order } from "../../order/entities/order.entity";
import { Payment } from "../../order/entities/payment.entity";

@Entity("user")
export class User extends BaseEntity {
    @Column({
        name: "firebase_uid",
        unique: true,
        nullable: true,
        type: "uuid"
    })
    firebase_uid?: string

    @Column({
        name: "push_token",
        unique: true,
        nullable: true,
        type: "varchar"
    })
    push_token?: string

    @Column({
        name: "name",
        type: "varchar",
        length: 100,
        nullable: false,
    })
    name!: string;

    @Column({
        name: "lastname",
        type: "varchar",
        length: 100,
        nullable: false,
    })
    last_name!: string;

    @Column({
        name: "email",
        type: "varchar",
        length: 100,
        nullable: false,
        unique: true
    })
    email!: string;

    @Column({
        name: "password",
        type: "varchar",
        length: 100,
        nullable: false,
        select: false
    })
    password!: string;

    @Column({
        name: "phone",
        type: "varchar",
        length: 20,
        nullable: true,
    })
    phone!: string | null;

    @Column({
        name: "role",
        type: "enum",
        enum: [Role.ADMIN, Role.CLIENT],
        default: Role.CLIENT,
    })
    role!: Role;

    @Column({
        name: "is_active",
        type: "boolean",
        default: true,
    })
    isActive!: boolean;

    @Column({
        name: "points",
        type: "integer",
        default: 0,
    })
    points!: number;

    @Column({
        name: "history_points",
        type: "integer",
        default: 0,
    })
    historyPoints!: number;

    @OneToMany(() => Address, (address) => address.user)
    addresses?: Address[]

    @OneToMany(() => Order, (order) => order.user)
    orders?: Order[]

    @OneToMany(() => Payment, (payment) => payment.verifiedBy)
    payments?: Payment[]
}
