import React from 'react'
import { navLinks } from '../constants/navLinks'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap/all'

const Navbar = () => {
    useGSAP(()=>{
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: '#nav',
                start: 'bottom top',
                scrub: true
            }
        });

        navTween.fromTo('#nav',{backgroundColor: 'transparent'}, {
            backgroundColor: '#00000050',
            backdropFilter: "blur(10px)",
            duration: 1,
            ease: 'power1.inOut'
        });
    })
  return (
    <nav className='w-full flex justify-center items-center'>
        <div className='md:mt-22 px-6 rounded-xl fixed w-[95%] mt-33' id='nav'>
            <a href="#home" className='flex items-center gap-2'>
                <img src="/images/logo.png" alt="" />
                <p>Velvet Pour</p>
            </a>
            <ul>
                {navLinks.map((link)=>(
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
