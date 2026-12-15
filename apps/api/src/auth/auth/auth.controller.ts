import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../../modules/users/entity/user.entity';
import { LoginDto } from './dto/login.dto';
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

    /** Endpoint protegido de referencia: requiere Bearer token. */
    @Get('me')
    me(@CurrentUser() user: User) {
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }
}
