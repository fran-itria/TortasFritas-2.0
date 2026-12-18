import { IsEnum, IsOptional, IsString } from "class-validator";
import { Role } from "@delivery/shared";

export class CreateUserDto {
    @IsString()
    name!: string

    @IsString()
    last_name!: string

    @IsString()
    email!: string

    @IsString()
    password!: string

    @IsString()
    @IsOptional()
    phone!: string | null

    @IsEnum(Role)
    @IsOptional()
    role!: Role

}