import styles from "@/core/styles/Home/CategorySectionStyles.module.scss"
import { Category } from "@/core/models/CategoryModel"
import CategoryCard from "./CategoryCard"
import { getCategories } from "@/services/categoryService"
const CategorySection = async () => {
  const categories: Category[] = await getCategories()

  return (
    <section className={`${styles.section}`}>
      {
        categories.slice(0, 3).map((category) => (
            <CategoryCard key={category.id} category={category} />
        ))
      }
    </section>
  )
}

export default CategorySection