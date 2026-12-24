import { ConflictException } from "@nestjs/common";
import { EntityManager, MoreThanOrEqual } from "typeorm";
import { Product } from "../../product/entities/product.entity";
import { Option } from "../../product/entities/option.entity";
import { OrderLine } from "./buildItems";

interface StockUse { id: string, name: string, units: number }

// stock null = sin control de stock; 0 = agotado
export const discountStock = async (lines: OrderLine[], manager: EntityManager) => {
    const products = new Map<string, StockUse>()
    const options = new Map<string, StockUse>()

    for (const { product, quantity, options: selected } of lines) {
        if (product.stock != null) {
            // Si las opciones definen stockUnits, el producto se descuenta según ellas
            const byOption = selected.filter(o => o.option.stockUnits != null)
            const unitsPerProduct = byOption.length
                ? byOption.reduce((sum, o) => sum + o.option.stockUnits! * o.quantity, 0)
                : 1
            addUse(products, product, unitsPerProduct * quantity)
        }
        for (const { option, quantity: optionQuantity } of selected) {
            if (option.stock != null) addUse(options, option, optionQuantity * quantity)
        }
    }

    await decrement(Product, products, manager)
    await decrement(Option, options, manager)
}

const addUse = (uses: Map<string, StockUse>, { id, name }: { id: string, name: string }, units: number) => {
    uses.set(id, { id, name, units: (uses.get(id)?.units ?? 0) + units })
}

const decrement = async (
    entity: typeof Product | typeof Option,
    uses: Map<string, StockUse>,
    manager: EntityManager
) => {
    // Siempre en el mismo orden, para que dos pedidos simultáneos no se bloqueen entre sí
    const sorted = [...uses.values()].sort((a, b) => a.id.localeCompare(b.id))

    for (const { id, name, units } of sorted) {
        // La condición va en el UPDATE: dos pedidos no pueden vender la misma unidad
        const { affected } = await manager.decrement(entity, { id, stock: MoreThanOrEqual(units) }, "stock", units)
        if (!affected) throw new ConflictException(`No hay stock suficiente de ${name}`)
    }
}
