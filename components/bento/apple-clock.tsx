"use client"

import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    type MotionValue,
} from 'motion/react'
import { useRef, useState, type ReactNode } from 'react'

const HOURS_ON_DIAL = 12
const MINUTES_PER_HOUR = 60
const SECONDS_PER_MINUTE = 60
const FULL_ROTATION_DEGREES = 360

const DEGREES_PER_HOUR = FULL_ROTATION_DEGREES / HOURS_ON_DIAL
const DEGREES_PER_MINUTE = FULL_ROTATION_DEGREES / MINUTES_PER_HOUR
const DEGREES_PER_SECOND = FULL_ROTATION_DEGREES / SECONDS_PER_MINUTE

const MINUTE_TICKS_PER_HOUR_TICK = MINUTES_PER_HOUR / HOURS_ON_DIAL

const NUMERAL_RADIUS_PERCENT = 36

type ClockAngles = {
    readonly hour: MotionValue<number>
    readonly minute: MotionValue<number>
    readonly second: MotionValue<number>
}

function useClock(): { angles: ClockAngles; timeLabel: string | null } {
    const hour = useMotionValue(0)
    const minute = useMotionValue(0)
    const second = useMotionValue(0)

    const [timeLabel, setTimeLabel] = useState<string | null>(null)
    const labelledMinute = useRef<number | null>(null)

    const prefersReducedMotion = useReducedMotion()

    useAnimationFrame(() => {
        const now = new Date()
        const currentMinute = now.getMinutes()

        const seconds = prefersReducedMotion
            ? now.getSeconds()
            : now.getSeconds() + now.getMilliseconds() / 1000
        const minutes = currentMinute + seconds / SECONDS_PER_MINUTE
        const hours = (now.getHours() % HOURS_ON_DIAL) + minutes / MINUTES_PER_HOUR

        second.set(seconds * DEGREES_PER_SECOND)
        minute.set(minutes * DEGREES_PER_MINUTE)
        hour.set(hours * DEGREES_PER_HOUR)

        if (labelledMinute.current !== currentMinute) {
            labelledMinute.current = currentMinute
            setTimeLabel(now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }))
        }
    })

    return { angles: { hour, minute, second }, timeLabel }
}

type ClockHandProps = {
    rotation: MotionValue<number>
    className: string
    children?: ReactNode
}

function ClockHand({ rotation, className, children }: ClockHandProps) {
    return (
        <motion.div className='absolute inset-0' style={{ rotate: rotation }}>
            <span className={`absolute bottom-1/2 left-1/2 -translate-x-1/2 rounded-full ${className}`} />
            {children}
        </motion.div>
    )
}

function DialTicks() {
    return (
        <>
            {Array.from({ length: MINUTES_PER_HOUR }, (_, index) => {
                const isHourTick = index % MINUTE_TICKS_PER_HOUR_TICK === 0
                const tickShape = isHourTick
                    ? 'h-[4.5%] w-[3px] bg-zinc-800'
                    : 'h-[2.5%] w-[1.5px] bg-zinc-400'

                return (
                    <div
                        key={index}
                        className='absolute inset-0'
                        style={{ transform: `rotate(${index * DEGREES_PER_MINUTE}deg)` }}
                    >
                        <span className={`absolute left-1/2 top-[3%] -translate-x-1/2 rounded-full ${tickShape}`} />
                    </div>
                )
            })}
        </>
    )
}

function DialNumerals() {
    return (
        <>
            {Array.from({ length: HOURS_ON_DIAL }, (_, index) => {
                const numeral = index + 1
                const angleInRadians = (numeral * DEGREES_PER_HOUR * Math.PI) / 180

                return (
                    <span
                        key={numeral}
                        className='absolute -translate-x-1/2 -translate-y-1/2 text-sm font-medium text-zinc-700'
                        style={{
                            left: `${50 + Math.sin(angleInRadians) * NUMERAL_RADIUS_PERCENT}%`,
                            top: `${50 - Math.cos(angleInRadians) * NUMERAL_RADIUS_PERCENT}%`,
                        }}
                    >
                        {numeral}
                    </span>
                )
            })}
        </>
    )
}

export default function AppleClock() {
    const { angles, timeLabel } = useClock()

    return (
        <motion.div
            role='img'
            aria-label={timeLabel ? `Analog clock showing ${timeLabel}` : 'Analog clock'}
            className='flex w-65 aspect-square items-center justify-center rounded-[4rem] border border-white/10
            bg-gradient-to-b from-zinc-700 via-zinc-900 to-black shadow-lg'
        >
            <div className='relative size-50 rounded-full bg-white ring-1 ring-black/10'>
                <DialTicks />
                <DialNumerals />

                <ClockHand rotation={angles.hour} className='h-[26%] w-[7px] bg-zinc-900' />
                <ClockHand rotation={angles.minute} className='h-[38%] w-[5px] bg-zinc-900' />
                <ClockHand rotation={angles.second} className='h-[42%] w-[2px] bg-orange-500'>
                    <span className='absolute left-1/2 top-1/2 h-[9%] w-[2px] -translate-x-1/2 rounded-full bg-orange-500' />
                </ClockHand>

                <span className='absolute left-1/2 top-1/2 flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-900'>
                    <span className='size-1 rounded-full bg-orange-500' />
                </span>
            </div>
        </motion.div>
    )
}
