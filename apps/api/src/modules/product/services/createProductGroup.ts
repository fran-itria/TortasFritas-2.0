import { NotFoundException } from "@nestjs/common"
import { EntityManager } from "typeorm"
import { GroupOptions } from "../entities/group-options.entity"
import { ProductGroup } from "../entities/product-group.entity"
import { Product } from "../entities/product.entity"

interface Props {
    manager: EntityManager,
    product: Product,
    groupOptionId?: string,
    maxSelection?: number,
    minSelection?: number,
    repeatValue?: boolean,
}

export const createProductGroup = async (dto: Props) => {
    if (dto.groupOptionId) {
        const groupOption = await dto.manager.findOneBy(GroupOptions, { id: dto.groupOptionId })
        if (!groupOption) throw new NotFoundException("Grupo de opciones no encontrado")
        await dto.manager.save(
            dto.manager.create(ProductGroup, {
                product: { id: dto.product.id },
                groupOption: { id: groupOption?.id },
                maxSelection: dto.maxSelection,
                minSelection: dto.minSelection,
                repeatValue: dto.repeatValue,
                clave: `${dto.product.id.split('-')[0]}-${groupOption?.id.split('-')[0]}`
            })
        )
    }
}