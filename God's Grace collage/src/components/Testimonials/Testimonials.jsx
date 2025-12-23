import './Testimonials.css'
import next_icon from '../../assets/next_icon.png'
import prev_icon from '../../assets/previous_icon.png'
import phot12 from '../../assets/phot12.png'
import photo15 from '../../assets/photo15.png'
import phot014 from '../../assets/phot014.png'
import photo6 from '../../assets/photo.6.avif'
import { useRef } from 'react'

const Testimonials = () => {

  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if(tx > -50){
      tx -= 25;
    }
    slider.current.style.transform = 'translateX(${tx})%';
  }
  const slideBackward =() => {
    if(tx < 0){
      tx += 25;
    }
    slider.current.style.transform = 'translateX(${tx})%';
  }


  return (
    <div className='testimonials'>
      <img src={prev_icon} className='back-icon' onClick={slideBackward}/>
      <img src={next_icon} className='next-icon' onClick={slideForward}/>

      <div className="slider">
        <ul Ref={slider}>
          <li>
            <div className="slide">
                <div className="user-info">
                    <img src={phot12} alt="User 1" />
                    <div>
                    <h3>Reed Pamela</h3>
                    <span>God's Grace Co/llage, USA</span>
                    <br />
                    </div>
                </div>
                <p>“God’s Grace University has truly helped me grow both academically and spiritually. The lecturers don’t just teach they mentor and inspire us to apply faith and integrity in everything we do. It’s a peaceful environment where education meets purpose.”</p>
            </div>
          </li>
          <li>
            <div className="slide">
                <div className="user-info">
                    <img src={photo15} alt="User 1" />
                    <div>
                    <h3>Barbara Johnson</h3>
                    <span>God's Grace Collage, USA</span>
                    </div>
                </div>
                <p>I really appreciate the university’s commitment to excellence. The courses are well-structured, and the professors make sure we understand the practical side of what we learn. It’s not just theory it’s real preparation for the future.</p>
            </div>
          </li>
          <li>
            <div className="slide">
                <div className="user-info">
                    <img src={phot014} alt="User 1" />
                    <div>
                    <h3>Austine Walker</h3>
                    <span>God's Grace Collage, USA</span>
                    </div>
                </div>
                <p>What I love most about God’s Grace University is the sense of family. Everyone from students to staff is approachable and kind. You never feel alone here; someone’s always ready to help you grow or pray with you when things get tough.</p>
            </div>
          </li>
          <li>
            <div className="slide">
                <div className="user-info">
                    <img src={photo6} alt="User 1" />
                    <div>
                    <h3>Emily Mundy</h3>
                    <span>God's Grace Collage, USA</span>
                    </div>
                </div>
                <p>The campus is beautiful and calm, perfect for studying and reflection. You can feel the positive energy the moment you walk in. It’s a place that motivates you to dream bigger and believe in yourself.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
