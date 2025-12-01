"use client"
import { useAppDispatch } from '@/lib/hooks'
import { Button } from '../ui/button'
import { addItemToCart } from '@/lib/features/cart/cartSlice'
import { Product } from '@/core/models/ProductionModel'
import toast from 'react-hot-toast'
const AddToCart = ({ product }: { product: Product }) => {
    const dispatch = useAppDispatch()
    return (
        <Button className="p-6 text-xl bg-gray-500 text-white rounded-full" onClick={() =>{ dispatch(addItemToCart(product)); toast.success("Ürününüz Sepete eklendi!")}}>Add to Cart</Button>
    )
}

export default AddToCart