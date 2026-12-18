import { ArrayNotEmpty, IsArray, IsBoolean, IsNumber, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { stringify } from "querystring";

class HoursDto {
    @IsString()
    day!: string

    @IsString()
    mañana!: string

    @IsString()
    tarde!: string
}

export class UpdateConfigDto {
    @IsUUID()
    id!: string

    @IsBoolean()
    @IsOptional()
    open?: boolean

    @IsArray()
    @ArrayNotEmpty({ message: "No se mandó ningún horario" })
    @ValidateNested({ each: true })
    @Type(() => HoursDto)
    @IsOptional()
    hours?: HoursDto[]

    @IsNumber()
    @IsOptional()
    costo_envio?: number

    @IsString()
    @IsOptional()
    alias_cvu!: string;

    @IsString()
    @IsOptional()
    titular_cuenta!: string;

    @IsNumber()
    @IsOptional()
    pesos_por_puntos?: number;

    @IsNumber()
    @IsOptional()
    vencimiento_coupon?: number | null;
}