import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { Response } from "express";
import { Public } from '../../common/decorators/public.decorator';
import { Role } from './enums/role.enum';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService
    ) { }

    @Post()
    @Public()
    async createUser(@Res() res: Response, @Body() body: CreateUserDto) {
        const user = await this.usersService.create(body);
        res.status(201).json(user);
    }

    @Get()
    @Roles(Role.ADMIN)
    async getAllUsers(@Res() res: Response) {
        const users = await this.usersService.findAll();
        res.status(200).json(users);
    }
}
