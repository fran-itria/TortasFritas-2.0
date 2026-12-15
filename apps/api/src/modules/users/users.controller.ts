import { Body, Controller, Post, Res } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { Response } from "express";
import { Public } from '../../common/decorators/public.decorator';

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
}
