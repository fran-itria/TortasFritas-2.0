import { IsInt, IsNumber, IsOptional, IsString, Min } from "class-validator";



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

    @IsInt()
    @Min(1)
    @IsOptional()
    stockUnits?: number
}