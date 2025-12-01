import { Product } from "@/core/models/ProductionModel"
import { Star } from "lucide-react"
import Image from "next/image"
import styles from "@/core/styles/Home/ProductCard.module.scss"
import Link from "next/link"
const ProductCard = ({ product }: { product: Product }) => {
    return (
        <Link href={`/products/${product.slug}`} className="w-full">
        <article className={`${styles.article} dark:border-2`} >
            <div className="group group-hover:brightness-75">
                {
                    product.images &&
                    <Image alt={product.title} src={product.images[0]} fill />
                }
            </div>
            <div>
                <p>{product.title}</p>
                <p>{product.description.slice(0, 100)}...</p>
            </div>
            <div>
                <Star color="yellow" fill="yellow" />
                <p>{product.stars} / 5 <span>({product.rateCount})</span></p>
            </div>
        </article>
        </Link>
    )
}

export default ProductCard