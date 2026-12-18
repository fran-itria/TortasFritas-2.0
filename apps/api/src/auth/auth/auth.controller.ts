import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
    Res,
} from '@nestjs/common';
import type { Response } from "express";
import { AuthService } from './auth.service';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../../modules/users/entity/user.entity';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../../modules/users/dto/create-user.dto';
// import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    /** Devuelve el `access_token` que va en **Authorize**. */
    @Public()
    @HttpCode(HttpStatus.OK)
    @Post('login')
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    @Post()
    @Public()
    async createUser(@Res() res: Response, @Body() body: CreateUserDto) {
        const user = await this.authService.create(body);
        res.status(201).json(user);
    }

    /** Endpoint protegido de referencia: requiere Bearer token. */
    @Get('me')
    me(@CurrentUser() user: User) {
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }
}
