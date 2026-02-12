export type Guitar = {
    id: number;
    name: string;
    image: string;
    description: string;
    price: number;
}

export type GuitarItem = Guitar & {
    quantity: number
}

export type CartItem = {
    id: number
    name: string
    image: string
    price: number
    quantity: number
}

// From src/reducers/cart-reducer.ts
export type CartActions =
    | { type: 'ADD_TO_CART', payload: { item: Guitar } }
    | { type: 'REMOVE_FROM_CART', payload: { id: Guitar['id'] } }
    | { type: 'INCREASE_QUANTITY', payload: { id: Guitar['id'] } }
    | { type: 'DECREASE_QUANTITY', payload: { id: Guitar['id'] } }
    | { type: 'CLEAR_CART' }

import type { Dispatch } from "react";

export type GuitarProps = {
    guitar: Guitar;
    dispatch: Dispatch<CartActions>;
}

export type HeaderProps = {
    cart: CartItem[]
    dispatch: Dispatch<CartActions>
}
