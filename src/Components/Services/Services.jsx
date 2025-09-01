import React, { Component } from 'react'
import './Services.css'
import imageone from '/src/assets/social.png'
import imagetwo from '/src/assets/graphic.jpeg'
import imagethree from '/src/assets/content.jpeg'
import imagefour from '/src/assets/webdesign.webp'

const Services = () => {
    return (
        <div>
            <div className="services">
                <h1>Services</h1>
                <div className="box">
                    <div className="box1">
                        <h1>Web Design</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, aut?</p>
                        <img src={imagefour} alt="" />
                    </div>
                    <div className="box1">
                        <h1>Graphic Design</h1>
                        <p>Lorem ipsum dolor sit, amedt consectetur adipisicing elit. Ipsam, maxime?</p>
                        <img src={imagetwo} alt="" />
                    </div>
                    <div className="box1">
                        <h1>Content Creation</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus, mollitia.</p>
                        <img src={imagethree} alt="" />
                    </div>
                    <div className="box1">
                        <h1>Social media</h1>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugiat, quae?</p>
                        <img src={imageone} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Services