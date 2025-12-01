import { Category } from "./CategoryModel"

export interface Product {
  id: string
  title: string
  slug: string
  stars: 0 | 1 | 2 | 3 | 4 | 5
  rateCount: number
  price: number
  discountedPrice?: number
  model: string
  description: string
  categories: Category[]
  images?: string[]
  isFeatured?: boolean
}