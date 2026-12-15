import { IsBoolean, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";


export class CreateAddressDto {
    @IsUUID()
    userId!: string

    @IsString()
    street!: string

    @IsNumber()
    number!: number

    @IsString()
    @IsOptional()
    alias?: string

    @IsOptional()
    @IsString()
    piso_depto?: string

    @IsOptional()
    @IsString()
    lat?: string

    @IsOptional()
    @IsString()
    lng?: string

    @IsOptional()
    @IsString()
    references?: string

    @IsOptional()
    @IsBoolean()
    predeterminada?: boolean
}