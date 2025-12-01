"use client"
import { useAppDispatch } from '@/lib/hooks'
import { Button } from './ui/button'
import { addItemToCart, decreaseQuantity } from '@/lib/features/cart/cartSlice'
import { CartItem } from '@/core/models/CartModel'
import toast from 'react-hot-toast'
const IncDescBtn = ({ item }: { item: CartItem }) => {
  const dispatch = useAppDispatch()
  return (
    <div className='flex'>
      <Button variant={'outline'} className='select-none' onClick={() => { dispatch(decreaseQuantity(item.id)); toast.success("Bir adet azaltıldı!") }}>-</Button>
      <Button variant={'outline'} className='bg-accent select-none cursor-auto'>{item.quantity}</Button>
      <Button variant={'outline'} className='select-none' onClick={() =>{ dispatch(addItemToCart(item)); toast.success("Bir adet eklendi!")}}>+</Button>
    </div>
  )
}

export default IncDescBtn