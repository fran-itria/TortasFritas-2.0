import { Module } from '@nestjs/common';
import { configurationShopController } from './configurationShop.controller';
import { configurationShopService } from './configurationShop.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigurationShop } from './entity/configurationShop.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ConfigurationShop])
  ],
  controllers: [configurationShopController],
  providers: [configurationShopService],
  exports: []
})
export class ConfigurationShopModule { }
