import Popup from "reactjs-popup";

import { GoLock, GoPerson, GoSearch } from "react-icons/go";

import "./index.css"

const Navbar = () => <nav className="navbar">
    <Popup
        trigger={
            <div className="hamburger-menu-container">
                <img src="https://res.cloudinary.com/dxvadraky/image/upload/v1756639017/Hamburger_Menu_sgyvcr.png" alt="hamburger menu"/>
            </div>
        }

        position="bottom left"
        arrow
    >
     <ul className="links">
        <li className="link">Shop</li>
        <li className="link">Explore</li>
        <li className="link">About</li>
        <li className="link">Rewards</li>
        <li >Contact</li>
    </ul>   
    </Popup>

    <div className="md-links">
        <div className="nav-heading-container">
            <h1 className="nav-heading">WHICH MANUKA IS FOR ME?</h1>
        </div>
        
        <h1 className="md-link">Shop</h1>

        <h1 className="md-link">Explore</h1>
    </div>

    <div className="logo-container">
        <img className="sm-logo" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756639017/logo-sm_oitwcc.png" alt = "logo"/>
        <img className="logo" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756662199/New_Zealand_Honey_Co._dovcvm.png" alt="logo" />
    </div>

    <div className="md-links-2">
        <h1 className="md-link">About</h1>
        <h1 className="md-link">Rewards</h1>
        <h1 className="md-link">Contact</h1>
    </div>

    <div className="icons">
        <GoPerson />
        <GoSearch />
        <div className="cart-icon-container">
            <GoLock />
            <div className="cart-count">0</div>
        </div>
    </div>
</nav>

export default Navbar