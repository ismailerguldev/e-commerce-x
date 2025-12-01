import CartTotalCard from "@/components/CartTotalCard"
import ShopCartProducts from "@/components/ShopCartProducts"
import { Fragment } from "react/jsx-runtime"

const CartPage = () => {
  return (
    <Fragment>
      <div className="w-full max-w-7xl mx-auto mt-16 grid lg:grid-cols-3 grid-cols-1 gap-4 h-screen">
        <div className="lg:col-span-2 col-span-1 space-y-4">
          <div className="bg-white dark:bg-black border p-4 max-h-max flex justify-between items-center rounded-lg">
            <span>Shop Cart</span>
            <span className="text-sm">Add a coupon</span>
          </div>
          <div className="bg-white dark:bg-black border p-4 min-h-max rounded-lg">
            <div className="text-2xl mb-2">Products</div>
            <ShopCartProducts />
          </div>
        </div>
        <div className="bg-white dark:bg-black border max-h-max p-4 rounded-lg fixed lg:static bottom-0 w-full">
          <CartTotalCard />
        </div>
      </div>
    </Fragment>
  )
}

export default CartPage