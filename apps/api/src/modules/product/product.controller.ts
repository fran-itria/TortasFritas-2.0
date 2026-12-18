import { Controller, Get, Post, Body, Patch, Param, Delete, Res } from '@nestjs/common';
import { GroupOptionsService, OptionsService, ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateGroupOptionDto } from './dto/groupOption.dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../users/enums/role.enum';
import { CreateOptionDto } from './dto/create-option.dto';
import { Response } from 'express';
import { Public } from '../../common/decorators/public.decorator';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Post()
  @Roles(Role.ADMIN)
  async create(@Body() createProductDto: CreateProductDto, @Res() res: Response) {
    const create = await this.productService.create(createProductDto);
    res.status(201).json(create)
  }

  @Get()
  @Public()
  async findAll(@Res() res: Response) {
    const all = await this.productService.all();
    res.status(201).json(all)
  }
}

@Controller('groupOption')
export class GroupOptionController {
  constructor(private readonly groupOptionsService: GroupOptionsService) { }

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() body: CreateGroupOptionDto) {
    return this.groupOptionsService.create(body);
  }

  @Get("/:id")
  findOneById(@Param() { id }: { id: string }) {
    return this.groupOptionsService.findById(id);
  }
}

@Controller('option')
export class OptionController {
  constructor(private readonly optionService: OptionsService) { }

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() body: CreateOptionDto) {
    return this.optionService.create(body);
  }

  @Post("bulk")
  @Roles(Role.ADMIN)
  bulkCreate(@Body() body: { groupId: string, options: { name: string }[] }) {
    return this.optionService.bulkCreate(body);
  }
}
