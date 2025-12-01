import { CartItem } from "@/core/models/CartModel"
import Image from "next/image"
import IncDescBtn from "./IncDescBtn"
//
const CartItemCard = ({ cartItem }: { cartItem: CartItem }) => {
    return (
        <div className="p-4 border grid grid-cols-10 gap-4 rounded-lg">
            <div className="relative aspect-square col-span-2">
                <Image alt="item" src={cartItem.images ? cartItem.images[0] : "https://picsum.photos/1000"} fill />
            </div>
            <div className=" col-span-6 space-y-2">
                <p className="text-xl">{cartItem.title}</p>
                <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, aspernatur?</p>
            </div>
            <div className="lg:col-span-2 col-span-10 lg:grid flex gap-4 lg:grid-cols-1 lg:grid-rows-3 items-center justify-items-center">
                <div className="row-span-2">
                    <IncDescBtn item={cartItem} />
                </div>
                {
                    cartItem.discountedPrice ? <span className="flex gap-5"><span className="text-2xl">{cartItem.discountedPrice}€</span>
                        <span className="text-sm text-gray-200 line-through bg-gray-500 h-max px-2 rounded-full">{cartItem.price}€</span>
                    </span> : <span className="text-2xl">{cartItem.price} €</span>
                }
            </div>
        </div>
    )
}

export default CartItemCard