import { IsString } from "class-validator";


export class CreateGroupOptionDto {
    @IsString()
    name!: string

    @IsString()
    title!: string
}