import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] pt-5 lg:mt-0 mt-[35vh] text-center'>
            <div className='lg:text-[9vw] text-[11vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-center justify-center'>L'étincelle</div>
            <div className='lg:text-[9vw] text-[11vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-start justify-center'>qui <div className='h-[7vw] w-[14vw] rounded-full overflow-hidden '><Video /></div>génère</div>
            <div className='lg:text-[9vw] text-[11vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-center justify-center'>la créativité</div>
        </div>
    )
}

export default HomeHeroText