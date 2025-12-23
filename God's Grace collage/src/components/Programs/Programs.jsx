// import React from 'react'
import './programs.css'
import photo1 from '../../assets/photo1.avif'
import photo5 from '../../assets/photo5.avif'
import photo3 from '../../assets/photo.3.avif'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faBook, faSchool, faGraduationCap } from '@fortawesome/free-solid-svg-icons'



const programs = () => {
  return (
    <div className='programs'>
      <div className="program">
        <img src={photo1} alt="" />
        <div className="caption"> 
          {/* <FontAwesomeIcon icon={faGraduationCap} className='icon' /> */}
          <p>Graduation Degree</p>
        </div>
      </div>
      <div className="program">
        <img src={photo5} alt=""/>
        <div className="caption">
          {/* <FontAwesomeIcon icon={faBook} className='icon' /> */}
          <p>Master Degree Program</p>
        </div> 
      </div>
      <div className="program">
        <img src={photo3} alt="" />
        <div className="caption"> 
          {/* <FontAwesomeIcon icon={faSchool} className='icon' /> */}
          <p>Postgraduate Program</p>
        </div>
      </div>
    </div>
  )
}

export default programs
