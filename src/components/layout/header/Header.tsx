import icon from "../../../shared/assets/svg/codX.svg"
import icon1 from "../../../shared/assets/svg/twitter.svg"
import icon2 from "../../../shared/assets/svg/instagram.svg"
import icon3 from "../../../shared/assets/svg/facebook.svg"
import "./Header.css"
import {Button} from "../../ui/button/Button.tsx";

export const Header = () => {
    return (
        <header>
            <div className="container">
                <div className="header-inner">
                    <div className="icon">
                        <img src={icon} alt="icon"/>
                    </div>

                    <div className="navbar">

                        <nav className="nav-links">
                            <a href="">About us </a>
                            <a href="">NFTs</a>
                            <a href="">Contact</a>
                        </nav>

                        <div className="header-icons">
                            <img src={icon1} alt="twitter"/>
                            <img src={icon2} alt="instagram"/>
                            <img src={icon3} alt="facebook"/>

                            <div className="header-button">
                                <Button title="View on OpenSea" variant="primary" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    )
}