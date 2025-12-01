import CategorySection from "@/components/Home/LayoutCateogrySection/CategorySection"

const Products = () => {
  return (
    <section className="w-full max-w-7xl mx-auto h-screen py-3">
      <div className=" px-4 lg:px-24 py-16 bg-white dark:bg-black shadow-lg rounded-2xl grid grid-cols-1 gap-5">
        <h1 className="text-4xl border-b-2 py-2">Product Categories</h1>
        <CategorySection />
      </div>  
    </section>
  )
}

export default Products