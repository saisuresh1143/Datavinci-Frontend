import Navbar from "../Navbar";

import "./index.css"

const Home = () => <div className="home-container">
    <Navbar />
    
    <div className="product-main-container">
        <div className="product-container">
            <div className="sm-product-container">
                <img className="sm-previous-image" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756668684/Button_-_Previous_slide_SVG_kctevx.png" alt="sm-previous"/>
                <div className="sm-product">
                    <img className="sm-product-image" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756639019/product-sm_bdvztc.png" alt="sm-product"/>
                </div>
                <img className="sm-next-image" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756668684/Button_-_Next_slide_SVG_gwjejc.png" alt="sm-next"/>
            </div>

            <div className="md-product-container">
                <img className="previous-image" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756708031/MD_Button_-_Previous_slide_SVG_h3ycqr.png" alt="previous"/>
                <div className="product">
                    <img className="product-image" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756708032/product_gyxwrk.png" alt="product"/>
                </div>
                <img className="next-image" src="https://res.cloudinary.com/dxvadraky/image/upload/v1756708031/MD_Button_-_Next_slide_SVG_gdgj3w.png" alt="next"/>
            </div>
        </div>

        <div className="product-details-container">
            <div>
                <h1 className="product-name">Manuka Honey</h1>
                <h1 className="product-umf">UMF<sup>TM</sup> 24+</h1>
                <h1 className="product-mgo">MGO 1122+</h1>
            </div>
        </div>
    </div>


</div>

export default Home;