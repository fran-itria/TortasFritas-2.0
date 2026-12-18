import { Body, Controller, Patch, Post, Res } from '@nestjs/common';
import { configurationShopService } from './configurationShop.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../users/enums/role.enum';
import { Response } from 'express';
import { UpdateConfigDto } from './dto/update.dto';

@Controller('configuration')
export class configurationShopController {
    constructor(
        private readonly configurationService: configurationShopService
    ) { }

    @Post()
    @Roles(Role.ADMIN)
    async create(@Res() res: Response) {
        const configuration = await this.configurationService.create()
        res.status(201).json(configuration)
    }

    @Patch()
    @Roles(Role.ADMIN)
    async update(@Res() res: Response, @Body() body: UpdateConfigDto) {
        const configuration = await this.configurationService.update(body)
        res.status(201).json({ message: "Actualización exitosa", configuration })
    }


}
