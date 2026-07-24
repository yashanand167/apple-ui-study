"use client"

import { motion } from 'motion/react'
import { useCallback, useState } from 'react'
import { Music, File, Mail, Minus } from 'lucide-react';
import { Globe } from 'lucide-react';

export default function StackedCards() {
    const cardBg = `https://i.pinimg.com/1200x/1b/47/f9/1b47f9c8d58127008e404ff6a8b12ae5.jpg`
    const dock = [
        {
            label: 'Safari',
            center: `var(--color-blue-300)`,
            edge: `var(--color-blue-700)`,
            icon: Globe
        },
        {
            label: 'Files',
            center: `var(--color-rose-300)`,
            edge: `var(--color-rose-700)`,
            icon: File
        },
        {
            label: 'Mail',
            center: `var(--color-pink-300)`,
            edge: `var(--color-pink-700)`,
            icon: Mail
        },
        {
            label: 'Music',
            center: `var(--color-indigo-300)`,
            edge: `var(--color-indigo-700)`,
            icon: Music
        }
    ]

    const [isMinimized, setIsMinimized] = useState(false)

    return (
        <div
            className='h-dvh w-full relative bg-cover bg-center bg-no-repeat flex items-end justify-center rounded-2xl'
            style={{
                backgroundImage: `url('${cardBg}')`
            }}
        >
            {!isMinimized && (
                <div className='absolute inset-0 flex items-center justify-center'>
                    <motion.div className='pointer-events-auto z-20 flex w-72 cursor-grab flex-col overflow-hidden shadow-sm shadow-black/10 ring-1 ring-black/10 active:cursor-grabbing bg-white rounded-2xl'>
                        <div className='h-10 flex items-center justify-end px-2'>
                            <button
                                onClick={() => setIsMinimized(true)}
                                className='flex size-8 items-center justify-center rounded-lg hover:bg-neutral-100'
                            >
                                <Minus size={16} />
                            </button>
                        </div>
                        <div className='h-32'>
                            
                        </div>
                    </motion.div>
                </div>
            )}
            <motion.div
                animate={{
                    width: isMinimized ? '20rem' : '14rem'
                }}
                className='mx-auto shadow-top-border mb-8 flex items-start gap-2 justify-start p-2 rounded-2xl backdrop-blur-sm border border-white/30'
            >
                {dock.map((icon, index) => (
                    <motion.button
                        key={index}
                        whileTap={{ scale: 0.96 }}
                        className='flex size-14 items-center justify-center text-white rounded-xl'
                        style={{
                            '--gradient-edge': icon.edge,
                            '--gradient-center': icon.center,

                            background: 'radial-gradient(circle, var(--gradient-center) 0%, var(--gradient-edge) 100%'
                        } as React.CSSProperties}
                    >
                        <icon.icon size={24} />
                    </motion.button>
                ))}
            </motion.div>
        </div>
    )
}