import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { CartItem } from '@/core/models/CartModel'

// Define a type for the slice state
interface CartState {
    cart: CartItem[]
}

// Define the initial state using that type
const initialState: CartState = {
    cart: [
        
    ]
}

export const cartSlice = createSlice({
    name: 'cart',

    initialState,
    reducers: {
        addItemToCart: (state, action: PayloadAction<Omit<CartItem, "quantity">>) => {
            const existItem = state.cart.find((i) => i.id === action.payload.id)
            if (existItem) {
                existItem.quantity += 1
            } else {
                state.cart.unshift({ ...action.payload, quantity: 1 })
            }
        },
        decreaseQuantity: (state, action: PayloadAction<string>) => {
            const existItem = state.cart.find((i) => i.id === action.payload)
            if (existItem) {
                if (existItem.quantity > 1) {
                    existItem.quantity -= 1
                } else {
                    state.cart = state.cart.filter((i) => i.id !== action.payload)
                }
            }
        },
        removeItemFromCart: (state, action: PayloadAction<string>) => {
            state.cart = state.cart.filter((i) => i.id !== action.payload)
        }
    }
})

export const { addItemToCart, decreaseQuantity, removeItemFromCart } = cartSlice.actions

export default cartSlice.reducer