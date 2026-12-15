import { Body, Controller, Patch, Post, Res } from '@nestjs/common';
import { AddressService } from './address.service';
import { Public } from '../../common/decorators/public.decorator';
import { CreateAddressDto } from './dto/create-address.dto';
import type { Response } from 'express';
import { Role } from '../users/enums/role.enum';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UpdateAddress } from './dto/update-address.dto';

@Controller('address')
export class AddressController {
    constructor(
        private readonly addressService: AddressService
    ) { }

    @Post()
    @Public()
    async create(@Body() body: CreateAddressDto, @Res() res: Response) {
        const addrress = await this.addressService.create(body)
        res.status(201).json(addrress)
    }

    @Patch()
    @Roles(Role.CLIENT)
    async updateAddress(@Body() body: UpdateAddress, @Res() res: Response) {
        const update = await this.addressService.update(body)
        res.status(200).json({ message: "Actualización exitosa", update })
    }
}
