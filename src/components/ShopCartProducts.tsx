"use client"

import { useAppSelector } from "@/lib/hooks"
import CartItemCard from "./CartItemCard"

const ShopCartProducts = () => {
    const items = useAppSelector((state) => state.cart.cart)
    return (
        <div className="space-y-4">
            {
                items.map((item) =>
                    <CartItemCard key={item.id} cartItem={item} />
                )
            }
        </div>
    )
}

export default ShopCartProducts