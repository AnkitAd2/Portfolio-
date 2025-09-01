import React from 'react'
import './About.css'
import profile_img from '/src/assets/me.jpg'

const About = () => {
    return (
        <div>
            <div className="about">
                <h1>About me</h1>
                <div className="about2">
                    <img src={profile_img} alt="" />
                    <div className="two">
                        <div>I am a frontend developer specializing in HTML, CSS, JavaScript, and React. Passionate about crafting engaging and user-friendly interfaces, I strive to contribute to the success and growth of businesses and organizations.</div>
                        <div> With dedication and enthusiasm, I bring creativity and precision to every project I work on.</div>
                    </div>
                </div>
                <div className="skill">
                    <div className="skills"><p>HTML and CSS</p><hr style={{ width: "60%" }} /></div>
                    <div className="skills"><p>React Js</p><hr style={{ width: "30%" }} /></div>
                    <div className="skills"><p>JavaScript</p><hr style={{ width: "40%" }} /></div>
                </div>
            </div>
        </div>
    )
}

export default About