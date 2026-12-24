import { DeliveryMethod, PaymentMethod } from "@delivery/shared";
import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsDate, IsEnum, IsInt, IsOptional, IsString, IsUUID, Min, ValidateNested } from "class-validator";

class ProductOption {
    @IsUUID()
    id!: string

    // Cantidad por cada unidad del producto
    @IsInt()
    @Min(1)
    quantity!: number
}

class Products {
    @IsUUID()
    productId!: string

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ProductOption)
    options?: ProductOption[]

    @IsInt()
    @Min(1)
    quantity!: number
}

export class CreateOrderDto {
    @IsString()
    @IsOptional()
    direction?: string

    @IsString()
    @IsOptional()
    lat?: string

    @IsString()
    @IsOptional()
    lng?: string

    @IsString()
    @IsOptional()
    references?: string

    @IsString()
    @IsOptional()
    clientNotes?: string

    @IsString()
    @IsOptional()
    client_name?: string

    @IsString()
    @IsOptional()
    client_lastname?: string

    @IsString()
    @IsOptional()
    client_phone?: string

    // Fecha y hora para la que se pide el pedido (vacío = lo antes posible)
    @Type(() => Date)
    @IsDate()
    @IsOptional()
    deliveredAt?: Date

    @IsEnum(PaymentMethod)
    paymentMethod!: PaymentMethod

    @IsEnum(DeliveryMethod)
    deliveredMethod!: DeliveryMethod

    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => Products)
    products!: Products[]
}
