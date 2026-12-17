import React from 'react'

const ServiceCard = ({ icon, title, description }) => {
    return (
        <div className='group h-full p-8 rounded-2xl border border-gray-100 dark:border-gray-800 bg-transparent shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-start text-left'>
            <div className='w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6 group-hover:-rotate-6 transition-all duration-300 shadow-inner'>
                <img src={icon} alt={title} className='w-7 h-7 duration-300 object-contain' />
            </div>
            <h3 className='text-xl font-bold mb-3 text-[#FCEBD3]'>{title}</h3>
            <p className='text-[#FCEBD3] leading-relaxed text-sm'>{description}</p>
        </div>
    )
}

export default ServiceCard
