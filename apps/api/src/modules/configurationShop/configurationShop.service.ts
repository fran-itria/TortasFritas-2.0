import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigurationShop } from './entity/configurationShop.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateConfigDto } from './dto/update.dto';

@Injectable()
export class configurationShopService {
    constructor(
        @InjectRepository(ConfigurationShop)
        private readonly configurationRepository: Repository<ConfigurationShop>
    ) { }


    async create() {
        return await this.configurationRepository.save(
            this.configurationRepository.create({
                alias_cvu: "TortasFritas.ft",
                hours: [
                    { day: "Lun", mañana: "09:00 - 13:00 hs", tarde: "16:30 - 23:00 hs" },
                    { day: "Mar", mañana: "09:00 - 13:00 hs", tarde: "16:30 - 23:00 hs" },
                    { day: "Mier", mañana: "09:00 - 13:00 hs", tarde: "16:30 - 23:00 hs" },
                    { day: "Jue", mañana: "09:00 - 13:00 hs", tarde: "16:30 - 23:00 hs" },
                    { day: "Vier", mañana: "09:00 - 13:00 hs", tarde: "16:30 - 23:00 hs" },
                    { day: "Sab", mañana: "09:00 - 13:00 hs", tarde: "16:30 - 23:00 hs" },
                    { day: "Dom", mañana: "-", tarde: "16:30 - 23:00 hs" }
                ],
                open: true,
                titular_cuenta: "Tania Marisa Nosetto",
            })
        )
    }

    async update(dto: UpdateConfigDto) {
        const { id, ...safeConfiguration } = dto

        const update = await this.configurationRepository.preload({ id, ...safeConfiguration })
        if (!update) throw new NotFoundException("Configuración no encontrada")

        return await this.configurationRepository.save(update)
    }


}
