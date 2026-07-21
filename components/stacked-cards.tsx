"use client"

import { motion, arc } from 'motion/react'
import { useState } from 'react'
import { Notebook } from 'lucide-react';

export default function StackedCards() {
    const [opened, setIsOpened] = useState(false);

    return (
        <div className="glass absolute inset-0 z-10 flex items-center justify-center">
            <div className="p-6 rounded-2xl text-white">
                <Notebook />
            </div>
        </div>
    )
}