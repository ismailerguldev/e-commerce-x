"use client"
import { useGLTF } from '@react-three/drei'
import { useRef } from 'react'
import { Euler } from 'three'

const ModelRenderer = ({ src, scale }: { src: string, scale?: number}) => {
    const model = useGLTF(src)
    const modelRef = useRef<typeof model.scene>(null)
    return (
        <group ref={modelRef} rotation={new Euler(0, 5 * Math.PI / 4, 0)}>
            <primitive object={model.scene} scale={scale ?? 5} />
        </group>
    )
}

export default ModelRenderer