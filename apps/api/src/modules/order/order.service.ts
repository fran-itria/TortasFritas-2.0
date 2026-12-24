import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { validateData } from './services/validate';
import { DataSource } from 'typeorm';
import { User } from '../users/entity/user.entity';
import { validateProducts } from './services/validateProducts';
import { buildItems } from './services/buildItems';
import { discountStock } from './services/discountStock';
import { createOrder } from './services/createOrder';

@Injectable()
export class OrderService {
  constructor(
    private readonly dataSource: DataSource
  ) { }
  async create(createOrderDto: CreateOrderDto, user?: User) {
    const { products, deliveredAt } = createOrderDto
    validateData(createOrderDto, user)

    return this.dataSource.transaction(async (manager) => {
      const productsDb = await validateProducts({ products, deliveredAt }, manager)
      const lines = buildItems(products, productsDb)
      await discountStock(lines, manager)
      const order = await createOrder(lines, createOrderDto, manager, user)

      return {
        id: order.id,
        number: order.number,
        state: order.state,
        subtotal: order.subtotal,
        deliveredCost: order.deliveredCost,
        total: order.total
      }
    })
  }

  findAll() {
    return `This action returns all order`;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}
