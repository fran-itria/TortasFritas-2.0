import { Module } from '@nestjs/common';
import { GroupOptionsService, OptionsService, ProductService } from './product.service';
import { GroupOptionController, OptionController, ProductController } from './product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductImage } from './entities/product-image.entity';
import { ProductGroup } from './entities/product-group.entity';
import { Option } from './entities/option.entity';
import { GroupOptions } from './entities/group-options.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Product,
      ProductImage,
      ProductGroup,
      Option,
      GroupOptions
    ])
  ],
  controllers: [ProductController, GroupOptionController, OptionController],
  providers: [ProductService, GroupOptionsService, OptionsService],
  exports: [GroupOptionsService]
})
export class ProductModule { }
