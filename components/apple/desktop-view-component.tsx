"use client"

import Image from "next/image"
import StackedCards from "../stacked-cards"

export default function Desktop() {
    return (
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-sm">
            <Image
                src="/Image.jpg"
                alt="background"
                fill
                className="object-cover"
            />
            <StackedCards />
        </div>
    )
}