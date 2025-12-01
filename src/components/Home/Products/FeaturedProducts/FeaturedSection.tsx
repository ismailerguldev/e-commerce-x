import { GET } from "@/app/api/products/route"
import { Product } from "@/core/models/ProductionModel"
import ProductCard from "../ProductCard"
import styles from "@/core/styles/Home/FeaturedSectionStyles.module.scss"
const FeaturedSection = async () => {
    const res = await GET()
    if (!res) {
        return null;
    }
    const products: Product[] = (await res.json() as Product[]).filter((a: Product) => a.isFeatured === true)
    return (
        <section className={styles.section}>
            <h3>🔥 Featured Products!</h3>
            <p>Check out all our new and on sale featured products!</p>
            <ul>
                {products.map(p => (
                    <li key={p.id} className="group w-1/6" >
                        <ProductCard product={p} />
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default FeaturedSection