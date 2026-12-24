import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { validateData } from './services/validate';
import { DataSource, Repository } from 'typeorm';
import { User } from '../users/entity/user.entity';
import { validateProducts } from './services/validateProducts';
import { buildItems } from './services/buildItems';
import { discountStock } from './services/discountStock';
import { createOrder } from './services/createOrder';
import { Order } from './entities/order.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { createPayment } from './services/createPayment';

@Injectable()
export class OrderService {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>
  ) { }
  async create(createOrderDto: CreateOrderDto, user?: User) {
    const { products, deliveredAt } = createOrderDto
    validateData(createOrderDto, user)

    return this.dataSource.transaction(async (manager) => {
      const productsDb = await validateProducts({ products, deliveredAt }, manager)
      const lines = buildItems(products, productsDb)
      await discountStock(lines, manager)
      const order = await createOrder(lines, createOrderDto, manager, user)
      await createPayment(order, manager)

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

  async findAll() {
    const orders = await this.orderRepository.createQueryBuilder('order')
      .leftJoin('order.items', 'item')
      .leftJoin('item.options', 'option')
      .leftJoin('order.payments', 'payment')
      .leftJoin('payment.verifiedBy', 'verifiedBy')
      .leftJoin('order.stateHistory', 'stateHistory')
      .select([
        'order.id',
        'order.number',
        'order.createdAt',
        'order.direction',
        'order.lat',
        'order.lng',
        'order.subtotal',
        'order.total',
        'order.deliveredCost',
        'order.references',
        'order.discount',
        'order.paymentState',
        'order.reasonRejected',
        'order.deliveredMethod',

        'payment.id',
        'payment.state',
        'payment.amount',
        'payment.method',
        'verifiedBy.id',

        'item.id',
        'item.productName',
        'item.price',
        'item.quantity',
        'item.isGift',

        'option.id',
        'option.optionName',
        'option.quantity',
        'option.aditionalPrice',
      ])
      .getMany()
    if (!orders) throw new NotFoundException("No hay ordenes registradas")
    return orders;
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
