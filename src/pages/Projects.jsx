import React from 'react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/all'


const Projects = () => {

    const projects = [{
        image1: '/images/Card1.png',
        image2: '/images/card2.jpg'
    }, {
        image1: '/images/card3.jpg',
        image2: '/images/card4.jpg'
    }, {
        image1: '/images/card5.jpg',
        image2: '/images/card6.jpg'
    }, {
        image1: '/images/card7.jpg',
        image2: '/images/card8.jpg'
    }, {
        image1: '/images/card9.jpg',
        image2: '/images/card10.jpg'
    }, {
        image1: '/images/card11.jpg',
        image2: '/images/card12.jpg'
    }, {
        image1: '/images/card13.jpg',
        image2: '/images/card14.jpg'
    }, {
        image1: '/images/card15.jpg',
        image2: '/images/card16.jpg'
    }, {
        image1: '/images/card17.jpg',
        image2: '/images/card18.jpg'
    }]

    gsap.registerPlugin(ScrollTrigger)

    useGSAP(function () {
        gsap.from('.hero', {
            height: 0,
            stagger: {
                amount: 0.1
            },
            scrollTrigger: {
                trigger: '.lol',
                start: 'top 100%',
                end: 'top -150%',
                scrub: true
            }
        })
    })

    return (
        <div className='lg:p-4 p-2 mb-[100vh]'>
            <div className='pt-[40vh]'>
                <h2 className='font-[font2] lg:text-[12vw] text-6xl uppercase'>Projets</h2>
            </div>
            <div className='lg:mt-5 lol'>
                {projects.map(function (elem, idx) {
                    return <div key={idx} className='hero w-full lg:h-[700px] flex lg:flex-row flex-col lg:gap-4 gap-2 mb-4'>
                        <ProjectCard image1={elem.image1} image2={elem.image2} />
                    </div>

                })}
            </div>
        </div>
    )
}

export default Projects