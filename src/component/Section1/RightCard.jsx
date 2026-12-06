import React from 'react'
import { ArrowRight } from 'lucide-react'

const RightCard = ({ img, into, tag, number }) => {
    return (
        <div className='relative h-full flex-1 overflow-hidden rounded-4xl'>
            <img className='absolute inset-0 h-full w-full object-cover' src={img} alt={tag} />
            <div className='absolute inset-0 p-8 flex flex-col justify-between'>
                <h2 className='bg-white rounded-full font-semibold h-12 w-12 flex justify-center items-center'>{number}</h2>
                <div>
                    <p className='text-white font-medium mb-6'>{into}</p>
                    <div className='flex items-center gap-3'>
                        <button className='bg-white text-black px-5 py-2 rounded-full font-semibold'>{tag}</button>
                        <button className='bg-white rounded-full h-10 w-10 flex justify-center items-center'><ArrowRight /></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightCard
