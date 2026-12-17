import React from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"
import SocialIcons from './SocialIcons'

const Footer = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className='bg-transparent pt-14 sm:pt-20 pb-10 mt-12 sm:mt-24 lg:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 text-[#FCEBD3] overflow-hidden'
        >
            <div className='flex flex-col md:flex-row justify-between items-start gap-10 mb-16'>
                {/* Left Side: Logo and Description */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className='flex flex-col items-start gap-5 max-w-sm'
                >
                    <img
                        src={assets.logo}
                        className='w-20 sm:w-24 h-auto object-contain rounded-lg border-2 border-black'
                        alt='Scene to Seen Logo'
                    />
                    <p className='text-sm text-[#FCEBD3] leading-relaxed'>
                        From strategy to execution, we craft digital solutions that move your business forward.
                    </p>

                    {/* Navigation Links directly under description */}
                    <div className='flex flex-wrap gap-4 sm:gap-6 text-sm font-semibold mt-4 text-[#FCEBD3]'>
                        <a href="#home" className='transition-opacity hover:opacity-80'>Home</a>
                        <a href="#services" className='transition-opacity hover:opacity-80'>Services</a>
                    </div>

                    <p className='text-sm text-[#FCEBD3] break-all'>
                        Official mail -{' '}
                        <a
                            href="mailto:connect.scenetoseen@gmail.com"
                            className='underline underline-offset-4 transition-opacity hover:opacity-80'
                        >
                            connect.scenetoseen@gmail.com
                        </a>
                    </p>

                    <div className='flex flex-col gap-1 text-sm text-[#FCEBD3]'>
                        <span className='font-semibold'>Phone:</span>
                        <div className='flex flex-wrap gap-x-4 gap-y-1'>
                            <a href="tel:8331826555" className='underline underline-offset-4 transition-opacity hover:opacity-80'>8331826555</a>
                            <a href="tel:7396430550" className='underline underline-offset-4 transition-opacity hover:opacity-80'>7396430550</a>
                            <a href="tel:6309726580" className='underline underline-offset-4 transition-opacity hover:opacity-80'>6309726580</a>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className='pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-5'>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.4 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    viewport={{ once: true }}
                    className='text-sm text-[#FCEBD3]'
                >
                    Copyright 2026 © Scene to Seen - All Right Reserved.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    viewport={{ once: true }}
                >
                    <SocialIcons />
                </motion.div>
            </div>
        </motion.div>
    )
}

export default Footer



