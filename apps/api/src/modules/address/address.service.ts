import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from './entity/address.entity';
import { User } from '../users/entity/user.entity';
import { Repository } from 'typeorm';
import { CreateAddressDto } from './dto/create-address.dto';

@Injectable()
export class AddressService {

    constructor(
        @InjectRepository(Address)
        private readonly addressRepository: Repository<Address>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) { }

    async create(dto: CreateAddressDto) {
        const user = this.userRepository.findOneBy({ id: dto.userId })

        if (!user) throw new NotFoundException('Usuario no encontrado')

        return await this.addressRepository.save(
            this.addressRepository.create({ ...dto, user: { id: dto.userId } })
        )
    }
}
