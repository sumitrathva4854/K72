import React from 'react'

const ProjectCard = (props) => {
    return (
        <>
            <div className='relative group transition-all rounded-none hover:rounded-[70px] overflow-hidden lg:w-1/2 h-full'>
                <img className='h-full w-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 transition-all group-hover:opacity-100  absolute  h-full w-full top-0 left-0  flex items-center justify-center'>
                    <h2 className='uppercase text-5xl font-[font2] border-2 pt-2 px-4 text-white border-white rounded-full '>vior le projet</h2>
                </div>
            </div>
            <div className='relative group transition-all rounded-none hover:rounded-[70px] overflow-hidden lg:w-1/2 h-full'>
                <img className='h-full w-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 transition-all group-hover:opacity-100  absolute  h-full w-full top-0 left-0  flex items-center justify-center'>
                    <h2 className='uppercase text-5xl font-[font2] border-2 pt-2 px-4 text-white border-white rounded-full '>vior le projet</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard