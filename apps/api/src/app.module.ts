import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScheduleModule } from '@nestjs/schedule';
import { databaseConfig } from './config/database'
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './auth/auth/auth.module';
import { AddressModule } from './modules/address/address.module';
import { ConfigurationShopModule } from './modules/configurationShop/configurationShop.module';
import { ConfigModule } from '@nestjs/config';

const domainsModules = [AuthModule, UsersModule, AddressModule, ConfigurationShopModule];
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ...databaseConfig,
    ...domainsModules
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
