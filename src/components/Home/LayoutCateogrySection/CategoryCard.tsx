import { Category } from '@/core/models/CategoryModel'
import styles from "@/core/styles/Home/CategoryStyles.module.scss"
import Icons from '@/services/iconService'
import Image from 'next/image'
import Link from 'next/link'

const CategoryCard = ({ category }: { category: Category }) => {
    return (
        <Link href={`/products/category/${category.id}`} className={`${styles.category} `}>
            {
                category.image &&
                <Image alt="Category" src={category.image} fill />
            }
            <div>
                <div className='dark:bg-[#121212] bg-slate-200'>
                    <Icons iconId={category.iconName} />
                </div>
                <p>{category.name.toLowerCase().replace(/^./, char => char.toUpperCase())}</p>
            </div>
        </Link>
    )
}

export default CategoryCard