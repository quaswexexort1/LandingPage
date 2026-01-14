import logo from '../../assets/ArocktLogo.png'
import WelcomeToArockt from '../../assets/WelcomeToArockt.png'
import BackgroundPhoto from '../../assets/backgroundphoto.png'

import './Header.scss'

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <img className="logo-main" src={logo} alt="" />

        <div className="welcome-block">
          <img className="welcomee" src={WelcomeToArockt} alt="" />

          <h1 className="title">
            Discover Your <br /> Dream Home
          </h1>

          <p className="subtitle">
            where the future of architecture intertwines with sustainability <br />
            to create transformative spaces, we are pioneers in crafting <br />
            environments that enhance human interactions and respect our <br />
            planet.
          </p>

          <button className="btn1">Get Started</button>
        </div>
      </div>

      <div className="header-right">
        <div className="top-nav">
          <nav className="nav">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Portfolio</a>
            <a href="#">Services</a>
          </nav>
          <button className="btn2">Contact Us</button>
        </div>

        <div className="backgrounddiv">
          <img className="backback" src={BackgroundPhoto} alt="" />
        </div>
      </div>
    </header>
  )
}

export default Header