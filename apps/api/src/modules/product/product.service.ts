import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { GroupOptions } from './entities/group-options.entity';
import { Repository } from 'typeorm';
import { CreateGroupOptionDto } from './dto/groupOption.dto';
import { Option } from './entities/option.entity';
import { CreateOptionDto } from './dto/create-option.dto';
import { Product } from './entities/product.entity';
import { DataSource } from 'typeorm/browser';
import { createProductGroup } from './services/createProductGroup';
import { createImages } from './services/createImages';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectDataSource()
    private readonly DataSource: DataSource
  ) { }

  async create(dto: CreateProductDto) {
    return await this.DataSource.transaction(async (manager) => {
      const { images, ...safeDto } = dto
      const product = await manager.save(manager.create(Product, { ...safeDto }))
      await createImages({ images, manager, productId: product.id })
      await createProductGroup({
        manager,
        product: { id: product.id },
        groupOptionId: dto.groupOptionId,
        maxSelection: dto.maxSelection,
        minSelection: dto.minSelection,
        repeatValue: dto.repeatValue
      })
      return product;
    })
  }

  async all() {
    return await this.productRepository.createQueryBuilder('product')
      .leftJoin('product.productGroup', 'productGroup')
      .leftJoin('productGroup.groupOption', 'groupOption')
      .leftJoin('groupOption.options', 'option')
      .select([
        'product.id',
        'product.name',
        'product.description',
        'product.basePrice',
        'product.active',
        'product.stock',
        'product.preparationHours',

        'productGroup.id',
        'productGroup.minSelection',
        'productGroup.maxSelection',
        'productGroup.repeatValue',

        'groupOption.id',
        'groupOption.name',
        'groupOption.title',

        'option.id',
        'option.name',
        'option.aditionalPrice',
        'option.active',
        'option.stockUnits',
      ])
      .getMany()
  }
}

@Injectable()
export class GroupOptionsService {
  constructor(
    @InjectRepository(GroupOptions)
    private readonly groupOptionRepository: Repository<GroupOptions>
  ) { }

  async create(dto: CreateGroupOptionDto) {
    return this.groupOptionRepository.save(
      this.groupOptionRepository.create(dto)
    )
  }

  async findById(id: string) {
    const group = await this.groupOptionRepository.findOne({
      where: { id },
      relations: {
        options: true
      },
      select: {
        options: {
          name: true,
          active: true,
          stock: true,
          stockUnits: true
        }
      }
    })
    if (!group) throw new NotFoundException("Grupo de opciones no encontrado")
    return group
  }
}

@Injectable()
export class OptionsService {
  constructor(
    @InjectRepository(Option)
    private readonly optionRepository: Repository<Option>
  ) { }

  async create(dto: CreateOptionDto) {
    return this.optionRepository.save(
      this.optionRepository.create({ ...dto, groupOption: { id: dto.groupId } })
    )
  }

  async bulkCreate(dto: { groupId: string, options: { name: string }[] }) {
    const optionsReturn = []
    for (const option of dto.options) {
      optionsReturn.push(
        await this.optionRepository.save(
          this.optionRepository.create({ ...option, groupOption: { id: dto.groupId } })
        )
      )
    }
    return optionsReturn
  }
}
