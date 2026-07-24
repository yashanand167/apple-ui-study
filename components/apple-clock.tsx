"use client"

import { motion } from 'motion/react'

export default function AppleClock() {
    const numbers = [
        "12",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
    ]
    return (
        <motion.div
            className='flex items-center justify-center w-70 aspect-square rounded-[4rem] 
            bg-gradient-to-b from-zinc-700 via-zinc-900 to-black shadow shadow-lg border border-gradient-to-b from-zinc-700 via-zinc-900 to-black'
        >
            <div
                className='flex w-50 h-50 items-center gap-2 aspect-circle bg-white 
                rounded-full justify-center backdrop-blur-md border border-gradient-to-b from-zinc-800 via-zinc-900 to-black'>
                {numbers.map((n, i) => {
                    const angle = (i - 3) * 30;
                    const r = 85;

                    const x = Math.cos((angle * Math.PI) / 180) * r;
                    const y = Math.sin((angle * Math.PI) / 180) * r;

                    return (
                        <span
                            key={n}
                            className="absolute text-md font-medium text-zinc-700"
                            style={{
                                left: `calc(50% + ${x}px)`,
                                top: `calc(50% + ${y}px)`,
                                transform: "translate(-50%, -50%)",
                            }}
                        >
                            {n}
                        </span>
                    );
                })}

            </div>
        </motion.div>
    )
}

