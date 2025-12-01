"use client"

import { useAppSelector } from "@/lib/hooks"
import { Button } from "./ui/button"

const CartTotalCard = () => {
    const items = useAppSelector(state => state.cart.cart)
    const countPrice = () => {
        let total = 0;
        for (let index = 0; index < items.length; index++) {
            const element = items[index];
            total += element.discountedPrice ? element.discountedPrice * element.quantity : element.price * element.quantity;
        }
        return total
    }
    return (
        <div className="space-y-4">
            <p className="text-2xl">Total Price</p>
            <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{
                    countPrice()
                } €</span>
            </div>
            <div className="flex justify-between">
                <span>Shipping Amount</span>
                <span>
                    15 €
                </span>
            </div>
            <hr />
            <div className="flex justify-between">
                <span>Total</span>
                <span className="font-bold">
                    {
                        countPrice() + 15
                    } €
                </span>
            </div>
            <Button className="w-full py-6 text-white dark:text-black mt-4">Buy Now</Button>
        </div>
    )
}

export default CartTotalCard