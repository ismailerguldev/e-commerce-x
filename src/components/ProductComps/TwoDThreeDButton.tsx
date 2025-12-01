"use client"
import { Dispatch, SetStateAction } from "react"
const TwoDThreeDButton = ({ isThree, setIsThree }: { isThree: boolean, setIsThree: Dispatch<SetStateAction<boolean>> }) => {
    return (
        <button type="button" className="rounded-full p-4 m-4 bg-gray-300 cursor-pointer hover:scale-110 transition duration-300 font-bold" onClick={() => {
            setIsThree(prev => !prev)
        }}>{isThree ? "3D" : "2D"}</button>
    )
}

export default TwoDThreeDButton