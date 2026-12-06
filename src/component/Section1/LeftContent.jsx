import React from 'react'
import { ArrowUpRight } from 'lucide-react';

const LeftContent = () => {
    return (
        <div className='h-full flex flex-col justify-between w-1/3 '>
            <div className='p-6'>
                <h3 className='text-7xl font-bold mb-7 '> Prospective <br /> <span className='text-gray-600'>customer </span><br /> segmentation</h3>
                <p className='text-xl font-medium text-gray-700'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate quia accusantium facilis sit corporis earum, aut quo blanditiis rem eveniet!</p>
            </div>
            <div><ArrowUpRight size={80} /></div>
        </div>
    )
}

export default LeftContent
