import React from 'react'
import RightCard from './RightCard'

const users = [
    {
        img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        into: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis repellat perferendis atque necessitatibus beatae assumend.",
        tag: "Satisfied"
    },
    {
        img: "https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        into: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis deserunt quod tenetur harum qui architecto debitis ea vero.",
        tag: "Underserved"
    },
    {
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        into: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis asperiores accusamus totam alias, fugit ipsam corrupti quisquam.",
        tag: "UnderBanked"
    }
]

const RightContent = () => {
    return (
        <div className='h-full w-2/3 p-4 flex gap-4'>
            {users.map((user, index) => (
                <RightCard key={index} img={user.img} into={user.into} tag={user.tag} number={index + 1} />
            ))}
        </div>
    )
}

export default RightContent
