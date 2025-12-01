"use client"

import { useFrame } from "@react-three/fiber"
import { RefObject } from "react"
import { Vector3 } from "three"

const CameraControl = ({ isMouseOn }: { isMouseOn: RefObject<boolean> }) => {
    useFrame((state) => {

        if (!isMouseOn.current) {
            state.camera.position.lerp(new Vector3(0, 0, 5), 0.02)
        }

    })
    return null
}

export default CameraControl