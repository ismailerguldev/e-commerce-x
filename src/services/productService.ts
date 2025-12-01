import { Product } from "@/core/models/ProductionModel"

export const getProducts = async () => {
    const products: Product[] = [
        {
            id: "123",
            title: "Premium Teddy Bear",
            categories: [{ id: "1", name: "toys" }],
            description: "lorem ipsum dolor sit amet",
            model: "/3dmodels/teddybear.glb",
            price: 45,
            rateCount: 10,
            slug: "teddy-bear-1",
            stars: 4,
            images: ["/images/productImages/4.webp"],
            discountedPrice: 25,
            isFeatured: true
        },
        {
            id: "456",
            title: "Premium Teddy Bear 2",
            categories: [{ id: "1", name: "toys" }],
            description: "lorem ipsum dolor sit amet",
            model: "/3dmodels/teddybear2.glb",
            price: 30,
            rateCount: 20,
            slug: "teddy-bear-2",
            stars: 3,
            images: ["/images/productImages/3.webp"],
            discountedPrice: 15,
            isFeatured: true
        },
        {
            id:"789",
            title:"Premium Teddy Bear 3",
            categories: [{id:"1",name:"toys"}],
            description:"lorem ipsum dolor sit ",
            model:"/3dmodels/teddybear3.glb",
            price:25,
            rateCount:15,
            slug:"teddy-bear-3",
            stars:5,
            images:["/images/productImages/2.webp"],
            isFeatured:true
        },
        {
            id:"000",
            title:"Premium Teddy Bear 4",
            categories: [{id:"1",name:"toys"}],
            description:"lorem ipsum dolor sit ",
            model:"/3dmodels/teddybear4.glb",
            price:25,
            discountedPrice:10,
            rateCount:15,
            slug:"teddy-bear-4",
            stars:5,
            images:["/images/productImages/1.webp"],
            isFeatured:true
        }
    ]
    return products
}
export const getProductBySlug = async (slug: string) => {
    const products = await getProducts()
    if (products) {
        const foundProduct = products.find(p => p.slug === slug)
        if (foundProduct) {
            return foundProduct
        } else {
            throw new Error("Not Found.")
        }
    } else {
        throw new Error("Not Found.")
    }
}
export const getProductsByCategory = async (categoryId: string) => {
    const AllProducts = await getProducts()
    if (!AllProducts) throw new Error("Not found");
    const CatProducts = AllProducts.filter(p => p.categories.some((c => String(c.id) === categoryId)))
    return CatProducts
}