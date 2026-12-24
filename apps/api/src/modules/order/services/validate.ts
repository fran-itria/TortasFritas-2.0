import { BadRequestException } from "@nestjs/common";
import { CreateOrderDto } from "../dto/create-order.dto";
import { DeliveryMethod } from "@delivery/shared";
import { User } from "../../users/entity/user.entity";
import { dateTimestampProvider } from "rxjs/internal/scheduler/dateTimestampProvider";

export const validateData = (data: CreateOrderDto, user?: User) => {
    if (!user && (!data.client_name || !data.client_lastname)) {
        throw new BadRequestException("Es necesario nombre y apellido para asociar el pedido")
    }

    if (!data.client_phone) {
        throw new BadRequestException("Es necesario número de celular para contactarnos")
    }

    if (!data.deliveredMethod)
        throw new BadRequestException("No se seleccionó ningún método de envío")
    if (data.deliveredMethod != DeliveryMethod.DELIVERY && data.deliveredMethod != DeliveryMethod.PICKUP)
        throw new BadRequestException("Método de envío no aceptado")

    if (data.deliveredMethod == DeliveryMethod.DELIVERY && !data.direction) {
        throw new BadRequestException("Se requiere dirección de envío")
    }
}
