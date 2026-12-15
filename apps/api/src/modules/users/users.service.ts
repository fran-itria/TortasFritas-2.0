import { ConflictException, Injectable } from '@nestjs/common';
import { User } from './entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { hash } from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) { }

    async create(user: CreateUserDto) {
        try {
            let { password } = user
            password = await hash(password, 10)
            const newUser = this.userRepository.create({ ...user, password });
            return await this.userRepository.save(newUser);
        } catch (error) {
            if (error instanceof QueryFailedError) {
                const driverError = error.driverError as {
                    code?: string;
                    constraint?: string;
                    detail?: string;
                };
                if (driverError.code === '23505') {
                    // Violación de UNIQUE en PostgreSQL
                    console.error(driverError);
                    if (driverError.detail?.includes('email')) {
                        throw new ConflictException('El correo electrónico ya está en uso');
                    }
                    throw new ConflictException('El registro ya existe');
                }
            }
            throw error;
        }
    }
}
