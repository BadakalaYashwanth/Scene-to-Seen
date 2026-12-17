import React, { useState } from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"


// Navbar component, receives theme and function to change theme
const Navbar = ({ theme, setTheme }) => {

    // Controls whether sidebar is open or closed
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        // Main navbar container, sticky at top with blur background
        //Motion is used for smooth animations
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className='flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-brand-gradient border-b border-[#FCEBD3]'>

            {/* Scene to Seen Logo */}
            <img
                src={assets.logo}
                className='w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-lg border-2 border-black'
                alt='Scene to Seen Logo'
            />

            {/* Navigation links + mobile sidebar */}
            <div
                className={`text-[#FCEBD3] sm:text-sm
                ${!sidebarOpen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-64 max-sm:max-w-[80vw] max-sm:px-8'}
                max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full
                max-sm:flex-col max-sm:bg-brand-gradient max-sm:text-[#FCEBD3] max-sm:pt-20
                flex sm:items-center gap-5 transition-all`}
            >

                {/* Close button for mobile sidebar */}
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="absolute right-4 top-4 sm:hidden cursor-pointer text-[#FCEBD3] p-1"
                    aria-label="Close Menu"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6 18L18 6M6 6L18 18"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>

                {/* Navigation links shown in navbar or mobile sidebar */}

                {/* Home link → takes user to Home section, also closes sidebar on mobile */}
                <a
                    onClick={() => setSidebarOpen(false)}  // closes the sidebar after clicking (mobile view)
                    href='#home'                           // scrolls to Home section
                    className='sm:hover:border-b'          // adds bottom border on hover (desktop only)
                >
                    Home
                </a>

                {/* Services link → takes user to Services section */}
                <a
                    onClick={() => setSidebarOpen(false)}  // closes sidebar after click
                    href='#services'                      // scrolls to Services section
                    className='sm:hover:border-b'         // hover underline effect on desktop
                >
                    Services
                </a>

                {/* Contact Us link → takes user to contact section */}
                <a
                    onClick={() => setSidebarOpen(false)}  // closes sidebar after click
                    href='#contact-us'                     // scrolls to Contact section
                    className='sm:hover:border-b'         // hover effect
                >
                    Contact Us
                </a>

                {/* Mobile Connect button inside drawer */}
                <a
                    onClick={() => setSidebarOpen(false)}
                    href="#contact-us"
                    className='sm:hidden btn-brand-gradient text-sm inline-flex items-center justify-center gap-2 text-[#FCEBD3] px-6 py-2.5 rounded-full cursor-pointer w-fit mt-2'
                >
                    Connect
                    <svg width="14" height="11" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M13.7969 5.90918L1.1362 5.90918" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.9817 10.2695L15.0938 5.90378L8.9817 1.53803" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </a>

            </div>

            {/* Right side actions */}
            <div className='flex items-center gap-4'>

                {/* Connect button (hidden on small screens) */}
                <motion.a
                    href="#contact-us"
                    className='btn-brand-gradient text-sm max-sm:hidden flex items-center gap-2 text-[#FCEBD3] px-6 py-2 rounded-full cursor-pointer'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                    Connect
                    <svg width="14" height="11" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M13.7969 5.90918L1.1362 5.90918" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.9817 10.2695L15.0938 5.90378L8.9817 1.53803" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.a>

                {/* Hamburger menu icon (only on small screens) */}
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="sm:hidden cursor-pointer p-1"
                    aria-label="Open Menu"
                    style={{ color: '#FCEBD3' }}
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M4 6H20M4 12H20M4 18H20"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>

            </div>

        </motion.div>
    )
}

export default Navbar