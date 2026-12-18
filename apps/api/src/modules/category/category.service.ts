import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entity/category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoryService {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>
    ) { }

    async create(dto: { name: string }) {
        return await this.categoryRepository.save(
            this.categoryRepository.create(dto)
        )
    }

    async update(dto: { id: string, name: string }) {
        const update = await this.categoryRepository.preload({ id: dto.id, name: dto.name })

        if (!update) throw new NotFoundException("No se encontro categoría a actualizar")

        return await this.categoryRepository.save(update)
    }

}
