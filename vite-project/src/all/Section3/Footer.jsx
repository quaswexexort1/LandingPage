import dom1 from '../../assets/dom1.png'
import dom2 from '../../assets/dom2.png'

import './Footer.scss'

const Footer = () => {
    return (
        <header className='header3'>
            <div>
                <img src={dom1} alt="" />
                <img src={dom2} alt="" />
            </div>

            <div className='middle'>
                <h1>About Us</h1>
                <h2>Welcome to Arockt, where the future of <br /> architecture intertwines with sustainability to <br /> create trans formative spaces. Founded with <br /> a vision to revolutionize the architectural <br /> landscape, </h2>
                <h3>Our mission is simple: to design spaces that <br /> inspire, function, and endure. We strive to meet <br /> the needs of today without compromising the <br /> ability of future generations to meet their own <br /> needs.  Our goal is to create buildings that not <br /> only stand the test of time but also contribute <br /> positively to their surroundings.</h3>
                <h4>At Arockt, we are constantly exploring new <br /> horizons in architecture and sustainability. <br /> We invite you to join us as we continue to design <br /> not just buildings, but better futures. Whether <br /> you are a potential client, a future team <br /> member, or someone interested in sustainable <br /> architecture, connect with us and be a part of <br /> our journey to make the world a better place <br /> through thoughtful and innovative design.</h4>
                <p>Together, let's build the future.</p>
                <button>Build The Future Today</button>
            </div>
        </header>
    ) 
}

export default Footer