"use client"

import { Suspense, useRef, useState } from "react"
import * as THREE from "three"
import { inSphere } from "maath/random"
import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"

const StarBackground = () => {
    const ref = useRef<THREE.Points>(null!)
    const { theme } = useTheme()
    const [sphere] = useState(() =>
        inSphere(new Float32Array(3000), { radius: 1.2 }) as Float32Array
    )
    const starColor = theme === "light" ? "#9BB6C4" : "#fff"
    useFrame((_state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10
            ref.current.rotation.y -= delta / 10
        }
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points
                ref={ref}
                positions={sphere}
                stride={3}
                frustumCulled
            >
                <PointMaterial
                    transparent
                    color={starColor}
                    size={0.005}
                    sizeAttenuation
                    depthWrite={false}
                />
            </Points>
        </group>
    )
}

const StarsCanvas = () => {
    const pathname = usePathname()
    if(pathname.includes("/products")){
        return null
    }
    return (
        <div className="fixed inset-0 w-full h-full z-50 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 1] }}
                // ÇÖZÜM BURADA: Canvas'ın kendisine de pointer-events: none veriyoruz
                style={{ pointerEvents: 'none' }}
            // Veya Tailwind kullanıyorsan className="pointer-events-none" da ekleyebilirsin ama style daha garantidir.
            >
                <Suspense fallback={null}>
                    <StarBackground />
                </Suspense>
            </Canvas>
        </div>
    )
}

export default StarsCanvas
