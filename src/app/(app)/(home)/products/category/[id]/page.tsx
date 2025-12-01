import ProductCard from "@/components/Home/Products/ProductCard"
import { getProductsByCategory } from "@/services/productService"
const CategoryProducts = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params
    console.log(id)
    const products = await getProductsByCategory(id)
    return (
        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-4 grid-cols-2 gap-5 p-6">
            {
                products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))
            }
        </div>
    )
}

export default CategoryProducts