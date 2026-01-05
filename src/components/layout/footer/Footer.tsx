import logo from "../../../shared/assets/svg/codX.svg"
import twitter from "../../../shared/assets/svg/twitter.svg"
import facebook from "../../../shared/assets/svg/facebook.svg"
import instagram from "../../../shared/assets/svg/instagram.svg"
import "./Footer.css"
import {Button} from "../../ui/button/Button.tsx";

export const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-section">
                    <div className="section-top">
                        <div className="join-the-community">
                            <img src={logo} alt="logo"/>
                            <p>Join the community</p>
                            <div className="logos">
                                <img src={twitter} alt="twitter"/>
                                <img src={instagram} alt="instagram"/>
                                <img src={facebook} alt="facebook"/>
                            </div>
                        </div>

                        <div className="links-section">
                            <p>Site</p>
                            <p>About us</p>
                            <p>NFTs</p>
                            <p>Contact</p>
                        </div>

                        <div className="links-section">
                            <p>Utility</p>
                            <p>Style guide</p>
                            <p>Lincensing</p>
                            <p>404</p>
                        </div>

                        <div className="stay-in-loop">
                            <p>Stay in the loop</p>
                            <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna at</p>
                            <div className="sign-up-section">
                                <input type="text" placeholder="Your email address"/>
                                <Button title="Sign up" variant="outline" />
                            </div>
                        </div>
                    </div>
                    <div className="section-bottom">
                        <p>© 2022 All rights reserved.</p>
                        <p>Created By <span>Udesly</span> Powered By <span>Webflow</span></p>
                    </div>
                </div>
            </div>
        </footer>
    )
}