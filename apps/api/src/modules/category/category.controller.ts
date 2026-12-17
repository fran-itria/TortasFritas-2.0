import { Body, Controller, Patch, Post, Res } from "@nestjs/common";
import { CategoryService } from "./category.service";
import { Roles } from "../../common/decorators/roles.decorator";
import { Role } from "../users/enums/role.enum";
import { Response } from "express";

@Controller('category')
export class CategoryController {
    constructor(
        private readonly categoryService: CategoryService
    ) { }

    @Post()
    @Roles(Role.ADMIN)
    async create(@Body() body: { name: string }, @Res() res: Response) {
        await this.categoryService.create(body)
        res.status(201).json({ message: "Categoría creada con éxito" })
    }

    @Patch()
    @Roles(Role.ADMIN)
    async update(@Body() body: { id: string, name: string }, @Res() res: Response) {
        await this.categoryService.update(body)
        res.status(201).json({ message: "Categoría actualizada con éxito" })
    }

}
