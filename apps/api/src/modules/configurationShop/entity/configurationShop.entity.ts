import { Column, Entity } from "typeorm";
import { BaseEntity } from "../../../common/entities/baseEntity";

@Entity("configuration")
export class ConfigurationShop extends BaseEntity {
    @Column({
        name: "open",
        type: "boolean",
        default: true
    })
    open!: boolean

    @Column({
        name: "hours",
        type: "jsonb"
    })
    hours!: { day: string, mañana: string, tarde: string }[]

    @Column({
        name: "costo_envío",
        type: "integer",
        nullable: true,
    })
    costo_envio?: number;

    @Column({
        name: "alias_cvu",
        type: "varchar",
        unique: true,
    })
    alias_cvu!: string;

    @Column({
        name: "titular_cuenta",
        type: "varchar",
        unique: true
    })
    titular_cuenta!: string;

    @Column({
        name: "pesos_por_punto",
        type: "integer",
        nullable: true
    })
    pesos_por_puntos?: number;

    @Column({
        name: "vencimiento_coupon",
        type: "integer",
        nullable: true,
    })
    vencimiento_coupon?: number | null;
}
