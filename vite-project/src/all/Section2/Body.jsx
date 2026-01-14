import OurCollection from '../../assets/OurCollection.png'

import './Body.scss'
const Body = () => {
    return (
        <header className='header2'>
            <div className='header2-left'>
                <img className='OurCollection' src={OurCollection} alt="" />

                <div className='firstblock'>
                    <h1 className='title'>Architectural <br /> Elegance Meets <br /> Innovations</h1>

                    <p>At Arockt, where each project embodies our commitment to <br /> innovation, sustainability, and architectural excellence. Dive into our <br /> diverse portfolio, showcasing a blend of aesthetics, functionality, and <br /> environmentally conscious design across various domains.</p>

                    <button>Book Your Dream House</button>
                </div>
            </div>
        </header>
    )
}


export default Body