import { Body, Controller, Post, Res } from '@nestjs/common';
import { AddressService } from './address.service';
import { Public } from '../../common/decorators/public.decorator';
import { CreateAddressDto } from './dto/create-address.dto';
import type { Response } from 'express';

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
}
