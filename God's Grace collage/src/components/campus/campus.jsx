import './campus.css'
import phot13 from '../../assets/phot13.png'
import phot014 from '../../assets/phot014.png'
import photo15 from '../../assets/photo15.png'
import photo16 from '../../assets/photo16.png'
import photo11 from '../../assets/photo11.png'

const campus = () => {
  return (
    <div className='campus'>
      <div className="gallery">
         <img src={phot13} alt="" />
         <img src={phot014} alt="" />
         <img src={photo15} alt="" />
         <img src={photo16} alt="" />
         <img src={photo11} alt="" />
      </div>
      <button className='dark-btn'>See more here </button>
    </div>
  )
}

export default campus
