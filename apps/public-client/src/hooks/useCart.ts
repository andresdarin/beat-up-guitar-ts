import { useMemo } from "react"
import type { CartItem } from "@repo/shared"

export const useCart = (cart: CartItem[]) => {

    const isEmpty = useMemo(() => cart.length === 0, [cart])
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart])

    return {
        isEmpty,
        cartTotal
    }
}
