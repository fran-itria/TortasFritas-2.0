import {
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './types/jwt-payload.type';
import { User } from '../../modules/users/entity/user.entity';
import { UsersService } from '../../modules/users/users.service';
import { CreateUserDto } from '../../modules/users/dto/create-user.dto';


export interface AuthResponse {
    accessToken: string;
    user: Omit<User, 'password'>;
}

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    async login(dto: LoginDto): Promise<AuthResponse> {
        const user = await this.usersService.findByEmailWithPassword(dto.email);

        // Mismo mensaje para email inexistente y password incorrecta: no filtramos
        // qué emails están registrados.
        const passwordOk =
            user && (await bcrypt.compare(dto.password, user.password));

        if (!user || !passwordOk) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        if (!user.isActive) {
            throw new UnauthorizedException('Usuario inactivo');
        }

        return this.buildResponse(user);
    }

    async create(user: CreateUserDto) {
        return this.buildResponse(await this.usersService.create(user));
    }

    private buildResponse(user: User): AuthResponse {
        const payload: JwtPayload = {
            sub: user.id
        };

        const { password: _password, ...safeUser } = user;

        return {
            accessToken: this.jwtService.sign(payload),
            user: safeUser,
        };
    }
}
