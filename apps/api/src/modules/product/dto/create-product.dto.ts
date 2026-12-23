import { IsArray, IsBoolean, IsInt, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateProductDto {
    @IsString()
    categoryId!: string

    @IsString()
    @IsOptional()
    groupOptionId?: string

    @IsString()
    name!: string

    @IsString()
    @IsOptional()
    description?: string

    @IsNumber()
    basePrice!: number

    @IsArray()
    @IsOptional()
    images?: string[]

    @IsNumber()
    @IsOptional()
    stock?: number

    @IsInt()
    @Min(0)
    @IsOptional()
    preparationHours?: number

    @IsNumber()
    @IsOptional()
    minSelection?: number

    @IsNumber()
    @IsOptional()
    maxSelection?: number

    @IsBoolean()
    @IsOptional()
    repeatValue?: boolean
}
