import uncle from "../../../shared/assets/png/uncle.png"
import s1 from "../../../shared/assets/png/mGrapher.png"
import s2 from "../../../shared/assets/png/boy.png"
import s3 from "../../../shared/assets/png/girl.png"
import "./WorkSection.css"
import {Button} from "../../ui/button/Button.tsx";

export const WorkSection = () => {
    return (
        <div className="work-section">
            <div className="container">
                <div className="our-work">
                    <div className="our-work-img">
                        <img src={uncle} alt="uncle"/>
                    </div>
                    <div className="our-work-info">
                        <div className="our-work-title">
                            <p>Our Work</p>
                            <p>“Um… what’s going on here?”</p>
                        </div>
                        <p>Nulla facilisi. Praesent molestie diam eu enim aliquet pellentesque. Vestibulum consectetur vestibulum tristique. Sed purus neque, maximus fermentum bibendum et, porta in sapien.</p>
                        <Button title="About Codx" variant="about" />
                    </div>
                </div>

                <div className="specialists">
                    <div className="specialists-info">
                        <div className="motion-graphic">
                            <div className="motion-graphic-num first">
                                <p>01</p>
                            </div>
                            <p>Motion Graphic</p>
                            <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna at</p>
                        </div>
                        <div className="motion-graphic">
                            <div className="motion-graphic-num second">
                                <p>02</p>
                            </div>
                            <p>Digital Illustration</p>
                            <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna at</p>
                        </div>
                        <div className="motion-graphic">
                            <div className="motion-graphic-num third">
                                <p>03</p>
                            </div>
                            <p>Photography</p>
                            <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna at</p>
                        </div>
                    </div>

                    <div className="slider">
                        <div className="slide">
                            <img src={s1} alt="Motion Graphic" />
                        </div>

                        <div className="slide">
                            <img src={s2} alt="Digital Illustration" />
                        </div>

                        <div className="slide">
                            <img src={s3} alt="Photography" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}