import { Category } from '@/core/models/CategoryModel';
import { NextResponse } from 'next/server';

export async function GET() {
  const categories: Category[] = [
    {
      id: "1",
      name: "clothies",
      iconName: "Shirt",
      image: "https://picsum.photos/1000"
    },
    {
      id: "2",
      name: "accessories",
      iconName: "Shoes",
      image: "https://picsum.photos/1000"
    },
    {
      id: "3",
      name: "Technology",
      iconName: "Computer",
      image: "https://picsum.photos/1000",
    }
  ]

  return NextResponse.json(categories, { status: 200 });
}