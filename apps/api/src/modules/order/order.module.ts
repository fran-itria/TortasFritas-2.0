import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderItemOption } from './entities/order-item-option.entity';
import { Payment } from './entities/payment.entity';
import { OrderStateHistory } from './entities/order-state-history.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Order,
      OrderItem,
      OrderItemOption,
      Payment,
      OrderStateHistory
    ])
  ],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule { }
