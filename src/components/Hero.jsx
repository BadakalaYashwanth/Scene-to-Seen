import React from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"

const Hero = () => {
    return (
        <div
            id='home'
            className='relative grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12 py-14 sm:py-20 px-4 sm:px-12 lg:px-24 xl:px-40 w-full overflow-hidden text-[#FCEBD3]'
        >
            <div className='flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6'>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className='text-3xl sm:text-5xl md:text-6xl xl:text-[72px] font-medium leading-tight xl:leading-[84px] max-w-2xl'>
                    <span className="pb-2 inline-block text-[#FCEBD3]">
                        Turning imagination into <span className='text-black'>digital impact.</span>
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className='max-w-lg text-[#FCEBD3]'>Creating meaningful connections and turning big ideas into interactive digital experiences.</motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className='w-full max-w-md mx-auto lg:ml-auto aspect-4/5 rounded-2xl overflow-hidden border border-[#FCEBD3]/30'
            >
                <img
                    src={assets.showcase_deliver}
                    alt='Scene to Seen — Shoot, Edit, Deliver creative showcase'
                    className='w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]'
                />
            </motion.div>
        </div>
    )
}

export default Hero