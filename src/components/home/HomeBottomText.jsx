import React from 'react'
import { Link } from 'react-router-dom'
const HomeBottomText = () => {
    return (
        <div className='font-[font2] flex items-center justify-center gap-2 pb-3'>
            <p className='absolute lg:w-80 w-70 right-5 lg:bottom-35 bottom-30 text-justify'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.

            </p>
            <Link to='./projects' className='text-[6.5vw] hover:border-[#D3FD50]
 hover:text-[#D3FD50] uppercase border-2 border-white rounded-full lg:px-8 px-6 leading-[6.5vw]'>Projects </Link>
            <Link to='./agence' className='text-[6.5vw] uppercase border-2 border-white rounded-full hover:border-[#D3FD50]   hover:text-[#D3FD50] lg:px-8 px-6 leading-[6.5vw]'>Agence </Link>
        </div>
    )
}

export default HomeBottomText