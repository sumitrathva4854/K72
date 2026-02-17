import React, { useContext, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { NavbarContext } from '../../context/NavContext'

const FullScreenNav = () => {
    const fullNavLinksRef = useRef(null)
    const fullScreenRef = useRef(null)

    const [navopen, setNavOpen] = useContext(NavbarContext)

    useGSAP(function () {

        const tl = gsap.timeline();

        tl.from('.stairing', {
            delay: 0.5,
            height: 0,
            stagger: {
                amount: -0.3
            }
        })
        tl.from('.link', {
            opacity: 0,
            rotateX: 90,
            stagger: {
                amount: -0.2
            }
        })
        tl.from('.navlink', {
            opacity: 0
        })

        if (navopen) {
            gsap.to('.fullscreennav', {
                display: 'block'
            })
        } else {
            gsap.to('.fullscreennav', {
                display: 'none'
            })
        }
    }, [navopen])

    return (
        <div ref={fullScreenRef} id='fullscreennav' className='fullscreennav hidden text-white overflow-hidden h-screen w-full absolute z-50'>
            <div className='h-screen w-full fixed'>
                <div className='h-full w-full flex'>
                    <div className="stairing h-full w-1/5 bg-black"></div>
                    <div className="stairing h-full w-1/5 bg-black"></div>
                    <div className="stairing h-full w-1/5 bg-black"></div>
                    <div className="stairing h-full w-1/5 bg-black"></div>
                    <div className="stairing h-full w-1/5 bg-black"></div>
                </div>
            </div>
            <div ref={fullNavLinksRef} className='relative'>
                <div className="navlink flex p-2 w-full justify-between items-start">
                    <div className=''>
                        <div className='lg:w-36 w-18'>
                            <svg className='w-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                                <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                            </svg></div>
                    </div>
                    <div onClick={() => {
                        setNavOpen(false)
                    }} className='lg:h-20 h-14 w-14 lg:w-20 relative cursor-pointer'>
                        <div className="lg:h-27 h-18 w-[0.1rem] absolute -rotate-45 origin-top  bg-[#D3FD50]"></div>
                        <div className="lg:h-27 h-18 w-[0.1rem] absolute right-0 rotate-45 origin-top bg-[#D3FD50]"></div>
                    </div>
                </div>
                <div className='py-18'>
                    <div className='link origin-top relative border-t-1 border-white'>
                        <h1 className='font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Projets</h1>
                        <div className='moveLink absolute text-black top-0 flex bg-[#D3FD50]'>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout Voir</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout Vior</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            </div>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout Voir</h2>
                                <img className='lg:h-22 h-10  rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout Vior</h2>
                                <img className='lg:h-22 h-10  rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-t-1 border-white'>
                        <h1 className='font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Agence</h1>
                        <div className='moveLink absolute text-black top-0 flex bg-[#D3FD50]'>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout saVoir</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout saVior</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/teamMembers/MEGGIE_640X290_2.jpg?w=640&h=290&s=547adc6f80885f8627de0683f7e03362" alt="" />
                            </div>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout saVoir</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/teamMembers/Carl_640X290.jpg?w=640&h=290&s=914a1d30b37d791492458db8753216d2" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour Tout saVior</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/teamMembers/MEGGIE_640X290_2.jpg?w=640&h=290&s=547adc6f80885f8627de0683f7e03362" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-t-1 border-white'>
                        <h1 className='font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>contact</h1>
                        <div className='moveLink absolute text-black top-0 flex bg-[#D3FD50]'>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour envoyer un fax</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour envoyer un fax</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            </div>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour envoyer un fax</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>Pour envoyer un fax</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-y-1 border-white'>
                        <h1 className='font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>blogue</h1>
                        <div className='moveLink absolute text-black top-0 flex bg-[#D3FD50]'>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>lire les articles</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>lire les articles</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            </div>
                            <div className='movex flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>lire les articles</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-[6vw] uppercase lg:leading-[0.8] lg:pt-5 pt-2 text-center'>lire les articles</h2>
                                <img className='lg:h-22 h-10 rounded-full shrink-0 lg:w-50 w-30 mx-7 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FullScreenNav