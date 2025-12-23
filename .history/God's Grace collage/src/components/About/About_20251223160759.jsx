import React from 'react'
import './About.css'
import photo3 from '../../assets/photo.3.avif'
// import playicon from '../../assets/playicon.png'

const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={photo3} alt="" className='about-img'/>
        {/* <img src={playicon} alt="" className='play-icon'/> */}
      </div>
      <div className="about-right">
        <h3>ABOUT UNITVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>Embark on a transformative educational journey with our university's comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education.</p>
        <p>with a focus on innovation, hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools, and communities.</p>
        <p>Whether you aspire to becomea teacher, administrator, councelor, or educational leader, our diverse range of programs offers the perfect pathway to achieve your goals and unlock your full potentials in shaping the future of education.</p>
      </div>
    </div>
  )
}

export default About
