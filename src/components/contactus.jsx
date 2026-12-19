import React, { useState } from 'react'
import { toast } from 'react-hot-toast'
import assets from '../assets/assets'
import Heading from './Heading'
import { motion } from "motion/react"

const ContactUs = () => {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        const toastId = toast.loading("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "fda60133-cdf3-4b8d-bf88-5bff06f20687");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setResult("Success!");
                toast.success("Form Submitted Successfully", { id: toastId });
                event.target.reset();
            } else {
                console.log("Error", data);
                setResult("Error");
                toast.error(data.message || "Submission failed", { id: toastId });
            }
        } catch (error) {
            console.error("Error", error);
            setResult("Error");
            toast.error("Something went wrong. Please try again.", { id: toastId });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            id="contact-us"
            className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 py-14 sm:py-24 text-[#FCEBD3] overflow-hidden"
        >
            <Heading
                title="Reach out to us"
                desc="Have a project in mind or just want to say hi? We'd love to hear from you."
            />
            <div className='grid grid-cols-1 lg:grid-cols-2 items-center gap-10 max-w-5xl w-full'>
                <div className='w-full max-w-md mx-auto aspect-4/5 rounded-2xl overflow-hidden border border-[#FCEBD3]/30'>
                    <img
                        src={assets.showcase_research}
                        alt='Scene to Seen — Your brand is ready for its digital mark'
                        loading='lazy'
                        className='w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]'
                    />
                </div>
                <form onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 w-full'>
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <p className='mb-2 text-sm font-medium'>Your name</p>
                    <div className='flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent'>
                        <img src={assets.person_icon} alt="" className='w-4' />
                        <input type="text" name="name" placeholder='Enter your name' required className='w-full p-3 text-sm bg-transparent outline-none text-[#FCEBD3] placeholder:text-[#FCEBD3]' />
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <p className='mb-2 text-sm font-medium'>Email ID</p>
                    <div className='flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent'>
                        <img src={assets.email_icon} alt="" className='w-4' />
                        <input type='email' name="email" placeholder='Enter your email' required className='w-full p-3 text-sm bg-transparent outline-none text-[#FCEBD3] placeholder:text-[#FCEBD3]' />
                    </div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className='sm:col-span-2'
                >
                    <p className='mb-2 text-sm font-medium'> Message</p>
                    <textarea name="message" rows={6} placeholder='Enter your message' required
                        className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-[#FCEBD3] placeholder:text-[#FCEBD3] min-h-[140px] sm:min-h-[180px]' />

                </motion.div>
                <motion.button
                    type="submit"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                    className='btn-brand-gradient text-[#FCEBD3] text-sm font-medium py-3 px-6 rounded-full w-fit flex items-center gap-2 transition-all hover:scale-105 cursor-pointer'
                >
                    <b>Submit</b>
                    <svg viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" className='w-4 h-3' aria-hidden="true">
                        <path d="M13.7969 5.90918L1.1362 5.90918" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.9817 10.2695L15.0938 5.90378L8.9817 1.53803" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.button>
                {result && <p className='sm:col-span-2 text-sm text-[#FCEBD3]'>{result}</p>}
            </form>
            </div>
        </motion.div>
    )
}

export default ContactUs