import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'

const Agence = () => {
    gsap.registerPlugin(ScrollTrigger)

    const imageDivRef = useRef(null);
    const imageRef = useRef(null);

    const imageArr = ['/images/agence-card1.jpg', '/images/agence-card2.jpg', '/images/agence-card3.jpg', '/images/agence-card4.jpg', '/images/agence-card5.jpg', '/images/agence-card6.jpg', '/images/agence-card7.jpg', '/images/agence-card8.jpg'];

    useGSAP(function () {
        gsap.to(imageDivRef.current, {
            scrollTrigger: {
                trigger: imageDivRef.current,
                start: 'top 19%',
                end: 'top -100%',
                pin: true,
                pinSpacing: true,
                pinReparent: true,
                pinType: 'transform',
                scrub: 1, //smooth scrubbing with 1s easing
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: function (elem) {
                    let imageIndex;
                    if (elem.progress < 1) {
                        imageIndex = Math.floor(elem.progress * imageArr.length);
                    } else {
                        imageIndex = imageArr.length - 1;
                    }
                    imageRef.current.src = imageArr[imageIndex];
                }
            }
        })
    })

    return (
        <div className='parent'>
            <div id='page1' className='py-1'>
                <div ref={imageDivRef} className='absolute lg:h-[20vw] h-[30vw] lg:top-32 lg:left-[30vw] left-[30vw] lg:w-[15vw] w-[17vw] lg:rounded-4xl rounded-xl overflow-hidden'>
                    <img ref={imageRef} className='h-full w-full object-cover' src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" alt="" />
                </div>
                <div className='relative font-[font2]'>
                    <div className='lg:mt-[55vh] mt-[30vh]'>
                        <h1 className='text-[19vw] text-center uppercase leading-[17vw]'>Soixan7e <br />
                            Douze</h1>
                    </div>
                    <div className='lg:pl-[50%] lg:mt-20 p-3'>
                        <p className='lg:text-4xl text-xl leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
                    </div>
                </div>
            </div>
            <div id='page2' className="h-screen"></div>
        </div>


    )
}

export default Agence