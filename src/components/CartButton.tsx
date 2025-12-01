"use client"
import { ShoppingCart } from "lucide-react"
import { Button } from "./ui/button"
import Link from "next/link"
import { useAppSelector } from "@/lib/hooks"

const CartButton = () => {
    const cartCount = useAppSelector(state => state.cart.cart.length)
    return (
        <Link href={"/cart"}>
            <div className="relative inline-block">
                <Button variant="outline" size="icon">
                    <ShoppingCart />
                </Button>
                {cartCount > 0 && (
                    <p className="absolute top-0 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-gray-600 text-xs font-bold text-white">
                        {cartCount}
                    </p>
                )}

            </div>
        </Link>
    )
}

export default CartButton