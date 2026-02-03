import './Background.css'
import image1 from '../../assets/image1.png'
import image2 from '../../assets/image2.png'
import image3 from '../../assets/image3.png'
import video1 from '../../assets/video1.mp4'

const Background = ({ heroCount, playStatus }) => {
  if (playStatus) {
    return (
      <video className="background" autoPlay muted loop>
        <source src={video1} type="video/mp4" />
      </video>
    )
  }

  if (heroCount === 0) {
    return <img className="background" src={image1} alt="" />
  }
  if (heroCount === 1) {
    return <img className="background" src={image2} alt="" />
  }
  if (heroCount === 2) {
    return <img className="background" src={image3} alt="" />
  }
}

export default Background
