import { Link } from 'react-router-dom'
import './index.css'
import { useLocation } from 'react-router-dom'

const HomeHeader = (props) => {
 const {inputdata,fetcheData} = props


    const location = useLocation()

    const renderinput = (event) => {
        inputdata(event.target.value)
    }

    const onData=(event) =>{
      return  fetcheData()
    }
    const keydown = (event) => {
        if (event.key === "Enter") {
            fetcheData()
        }
    }
    return (
        <nav className='home-head'>
            <div className='home-head-cont'>
                <Link to={"/"}>
                    <div className='Container'>
                        <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772082040/Vector_6_jpydmt.png' />
                        <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081966/Vector_2_w4wkjp.png' />
                        <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081957/Vector_1_njhfp0.png' />
                        <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081950/Vector_3_x9rejo.png' />
                        <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081946/Vector_4_btrqyr.png' />
                        <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081941/Vector_5_vhjxxi.png' />
                    </div>
                </Link>

                <Link to={"/"} className='home-head-link'>Home</Link>
                <Link to={"/popular"} className='home-head-link'>Popular</Link>
            </div>
            <div className='home-head-cont'>
                <Link to={"/search"}>
                    {location.pathname === "/search" &&
                        <div>
                            <input type="text" placeholder='Search' className='search-input' onChange={renderinput} onKeyDown={keydown} />
                            <img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772620512/search_1_m9k62r.png" className='search' onClick={onData} />
                        </div>}
                    {location.pathname !== "/search" && <img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772620512/search_1_m9k62r.png" className='search' />}
                </Link>
                <Link to={"/user"} className='home-head-link'><img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772097371/Avatar_vqoa7o.png" alt='user' width={"50px"} height={"50px"} /></Link>
            </div>
        </nav>
    )
}

export default HomeHeader
