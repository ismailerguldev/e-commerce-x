import { Product } from '@/core/models/ProductionModel';
import { getProductBySlug } from '@/services/productService';
import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: { slug: string } }) {
    const product: Product = await getProductBySlug(params.slug)
    if (product) {
        return NextResponse.json(product, { status: 200 });
    }

}