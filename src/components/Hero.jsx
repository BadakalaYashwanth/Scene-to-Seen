import React from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"

const Hero = () => {
    return (
        <div
            id='home'
            /*Center the Content and padding "Trusted by 10k+ people"*/
            className='relative flex flex-col items-center gap-5 sm:gap-6 py-14 sm:py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-[#FCEBD3]'
        >
            <motion.h1
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
                className='text-3xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium leading-tight xl:leading-[95px] max-w-5xl mb-2'>
                <span className="pb-4 inline-block text-[#FCEBD3]">
                    Turning imagination into <span className='text-black'>digital impact.</span>
                </span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
                className='max-w-lg text-center text-[#FCEBD3] mb-6'>Creating meaningful connections and turning big ideas into interactive digital experiences.</motion.p>
        </div >
    )
}

export default Hero