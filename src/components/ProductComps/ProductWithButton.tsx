"use client"
import TwoDThreeDButton from './TwoDThreeDButton'
import Scene from '../Scene'
import { Product } from '@/core/models/ProductionModel'
import { useState } from 'react'

const ProductWithButton = ({ product }: { product: Product }) => {
    const [isThree, setIsThree] = useState<boolean>(true)
    return (
        <div className="hidden col-span-5 lg:flex lg:flex-col items-end overflow-hidden bg-white rounded-3xl border border-gray-100 shadow-xl aspect-square">
            <TwoDThreeDButton isThree={isThree} setIsThree={setIsThree} />
            <Scene scale={5} src={product.model} isThree={isThree} />
        </div>
    )
}

export default ProductWithButton