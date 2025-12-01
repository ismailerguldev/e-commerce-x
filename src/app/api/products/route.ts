import { getProducts } from '@/services/productService';
import { NextResponse } from 'next/server';

export async function GET() {
  const products = await getProducts()
  if (products) {
    return NextResponse.json(products, { status: 200 });
  }
}