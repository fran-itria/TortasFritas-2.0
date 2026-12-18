import { CreateAddressDto } from "./create-address.dto";

export type UpdateAddress =
    Pick<
        CreateAddressDto,
        "alias" | "number" | "street" | "piso_depto" | "predeterminada" | "references"
    >
    &
    { id: string }