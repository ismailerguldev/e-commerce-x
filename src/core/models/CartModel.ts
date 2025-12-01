import { Product } from "./ProductionModel";

export interface CartItem extends Pick<Product, "id" | "title" | "price" | "discountedPrice" | "images">{
    quantity:number;
}