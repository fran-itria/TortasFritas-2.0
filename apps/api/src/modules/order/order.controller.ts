import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Res } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/optional-jwt-auth.guard';
import { User } from '../users/entity/user.entity';
import type { Response } from 'express';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '@delivery/shared';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) { }

  @Post()
  @Public()
  @UseGuards(OptionalJwtAuthGuard)
  async create(
    @Body() createOrderDto: CreateOrderDto,
    @Res() res: Response,
    @CurrentUser() user?: User
  ) {
    const order = await this.orderService.create(createOrderDto, user);
    res.status(201).json(order)
  }

  @Roles(Role.ADMIN)
  @Get()
  async findAll(@Res() res: Response) {
    const orders = await this.orderService.findAll();
    res.status(200).json(orders)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.orderService.update(+id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.orderService.remove(+id);
  }
}
