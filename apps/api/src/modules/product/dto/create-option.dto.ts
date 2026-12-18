import { IsNumber, IsOptional, IsString } from "class-validator";



export class CreateOptionDto {
    @IsString()
    groupId!: string

    @IsString()
    name!: string

    @IsNumber()
    @IsOptional()
    aditionalPrice?: number

    @IsNumber()
    @IsOptional()
    stock?: number
}