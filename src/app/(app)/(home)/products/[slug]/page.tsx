import ForceTheme from "@/components/ForceTheme"
import AddToCart from "@/components/ProductComps/AddToCart"
import ProductWithButton from "@/components/ProductComps/ProductWithButton"
import { getProductBySlug } from "@/services/productService"
import { Star } from "lucide-react"
import Link from "next/link"
import { Fragment } from "react/jsx-runtime"

const ProductDetail = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params
    const product = await getProductBySlug(slug)
    return (
        <div className="min-h-screen py-12 px-6 lg:px-8 bg-gray-100 text-black">
            <div className="grid grid-cols-12 gap-y-4 mx-auto max-w-7xl">
                <ForceTheme />
                <p className="col-span-12">
                    <Link href={"/"}>Home</Link> -{`>`} <Link href={"/products"}>Products</Link> -{`>`} <Link href={`/products/${product.slug}`}>{product.title}</Link>
                </p>
                <ProductWithButton product={product} />
                <div className="col-span-12 lg:col-span-7 lg:px-16 py-8 grid grid-cols-12">
                    <div className="col-span-12 flex flex-col gap-5 justify-between items-start">
                        <h1 className="text-5xl font-bold w-full">{product.title}</h1>
                        <div className="flex gap-4 items-center">
                            <div className="flex gap-1 items-center">
                                {
                                    [...Array(product.stars)].map((_, i) => (
                                        <Star key={i} fill="#FFD000" color="#FFD000" size={24} />
                                    ))
                                }
                            </div>
                            <p>({product.rateCount} Verified Reviews)</p>
                        </div>
                        <div className="flex items-baseline gap-3">
                            {
                                product.discountedPrice ?
                                    <Fragment>
                                        <p className="ml-6 text-4xl font-bold">{product.discountedPrice}€</p>
                                        <span className="line-through text-gray-700 text-sm font-bold px-2 py-1 rounded-full uppercase tracking-widest">
                                            {product.price}€
                                        </span>
                                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-widest">
                                            Best Offer
                                        </span>
                                    </Fragment>
                                    :
                                    <p className="ml-6 text-4xl font-bold">{product.price}€</p>
                            }
                        </div>
                        <p className="ml-6 border-l-4 border-gray-200 pl-8 tracking-wider text-lg">{product.description}qwdlş kwsahnd adslka sndasn dlsan ldkansl kansdlkan dlsnkalsdnlaskdn qwmdnqwknmdk  qdnk k qlwnk dşlkewnfelşkn fbndjqw ndkjqbwn dqwjnd qwjnd qwjkn qwjkn qwjknd qwnjd kqjwnd kqwjndqwkjn dqwjkn wqjkndn</p>
                        <AddToCart product={product} />
                    </div>
                </div>
                <div className="col-span-12 mt-8">
                </div>
            </div>
        </div>
    )
}

export default ProductDetail