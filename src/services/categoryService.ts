import { Category } from "@/core/models/CategoryModel"

export const getCategories = async () => {
    const categories: Category[] = [
        {
            id: "1",
            name: "Toys",
            iconName: "Toys",
            image: "/images/categoryImages/toys.jpg"
        },
        {
            id: "2",
            name: "ElEctRoniCs",
            iconName: "eLecTrOnics",
            image: "/images/categoryImages/electronics.jpg"
        },
        {
            id: "3",
            name: "cOmPuTers",
            iconName: "computers",
            image: "/images/categoryImages/computers.jpg"
        }
    ]
    if (!categories) throw new Error("Categories not found");
    return categories
}