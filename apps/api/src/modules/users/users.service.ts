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

    async findAll(): Promise<User[]> {
        return await this.userRepository.find({
            relations: {
                addresses: true
            },
            select: {
                addresses: {
                    alias: true,
                    street: true,
                    number: true
                }
            }
        });
    }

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

    async findById(id: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { id } });
    }

    findByEmailWithPassword(email: string): Promise<User | null> {
        return this.userRepository
            .createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', { email })
            .getOne();
    }
}
