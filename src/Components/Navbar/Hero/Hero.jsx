import React from 'react'
import './Hero.css'
import profile_img from '/src/assets/me.jpg'


const Hero = () => {
    return (
        <div className='hero'>
            <img src={profile_img} alt="" />
            <h1><span>I am Ankit Adhikari</span>, frontend developer based in Nepal.</h1>
            <p>I'm an Frontend developer from Itahari,Nepal with 10 years of experience in multiple companies like Google, Apple and Tesla </p>
            <div className="heroaction">
                <div className="heroconnect">Connect with me</div>
                <div className="heroresume">My resume</div>
            </div>
        </div>
    )
}
export default Hero