import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className="hero">
      <video
        className="hero__video"
        src="https://res.cloudinary.com/drykxz5sw/video/upload/v1780669807/Turn_it_into_animated_video_by_atzguj.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  )
}

export default Header
