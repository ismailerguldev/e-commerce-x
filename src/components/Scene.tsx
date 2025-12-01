"use client"
import { Canvas } from '@react-three/fiber'
import ModelRenderer from './ModelRenderer'
import { Environment, OrbitControls } from '@react-three/drei'
import { useRef } from 'react'
import CameraControl from './CameraControl'

const Scene = ({ scale, src,isThree }: { src: string, scale: number, isThree?:boolean }) => {
    const isMouseOn = useRef(false)

    return (
        <Canvas>
            {
                isThree && <OrbitControls makeDefault enableZoom={false} enablePan={false} onStart={()=> isMouseOn.current = true} onEnd={()=> isMouseOn.current = false} />
            }
            <ModelRenderer src={src} scale={scale} />
            <Environment preset='studio' />
            <CameraControl isMouseOn={isMouseOn} />
        </Canvas>
    )
}

export default Scene