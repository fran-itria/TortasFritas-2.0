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
import { ProductModule } from './modules/product/product.module';
import { CategoryModule } from './modules/category/category.module';
import { OrderModule } from './modules/order/order.module';

const domainsModules = [
  AuthModule,
  UsersModule,
  AddressModule,
  ConfigurationShopModule,
  CategoryModule,
  ProductModule,
  OrderModule
];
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
