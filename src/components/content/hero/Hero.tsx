import c1 from "../../../shared/assets/png/boy.png"
import c2 from "../../../shared/assets/png/girl.png"
import bIcon from "../../../shared/assets/svg/boy-icon.svg"
import gIcon from "../../../shared/assets/svg/girl-icon.svg"
import "./Hero.css"

export const Hero = () => {
    return (
        <div className="hero-section">
            <div className="container">
                <div className="row">
                    <div className="digital-ex">
                        <p>Extraordinary NFTs</p>
                        <p>Change your Digital Experience</p>
                        <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna
                            at</p>
                    </div>

                    <div className="threeD-characters">
                        <div className="card boy">
                            <img src={c1} alt="boy" className="card-img-boy" />
                            <div className="info">
                                <img src={bIcon} alt="boy-icon"/>
                                <p>Lee Stone</p>
                            </div>
                        </div>
                        <div className="card girl">
                            <img src={c2} alt="girl" className="card-img-girl" />
                            <div className="info">
                                <img src={gIcon} alt="girl-icon"/>
                                <p>Mia Potter<br/><span>Digital creator</span></p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <div className="section-divider"></div>
        </div>
    )
}