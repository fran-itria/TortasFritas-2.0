import { Body, Controller, Post, Res } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { Response } from "express";

@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService
    ) { }

    @Post()
    async createUser(@Res() res: Response, @Body() body: CreateUserDto) {
        const user = await this.usersService.create(body);
        res.status(201).json(user);
    }
}
