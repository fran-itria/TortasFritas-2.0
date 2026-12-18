import { EntityManager } from "typeorm"
import { ProductImage } from "../entities/product-image.entity"

interface Props {
    productId: string
    images?: string[]
    manager: EntityManager
}

export const createImages = async ({ images, manager, productId }: Props) => {
    if (images && images.length)
        for (const image of images) {
            await manager.save(
                manager.create(ProductImage, { product: { id: productId }, url: image })
            )
        }
}