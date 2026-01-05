import ghost from "../../../shared/assets/png/ghost3D.png"
import chef from "../../../shared/assets/png/chef3D.png"
import shipCaptain from "../../../shared/assets/png/shipcaptain3D.png"
import monster1 from "../../../shared/assets/png/monster3D1.png"
import monster2 from "../../../shared/assets/png/monster3D2.png"
import monster3 from "../../../shared/assets/png/moster3D3.png"
import zombie from "../../../shared/assets/png/zomb3D.png"
import runner from "../../../shared/assets/png/runner3D.png"
import swimer from "../../../shared/assets/png/swimer3D.png"
import conter from "../../../shared/assets/png/conter3D.png"
import "./NFTSlider.css"

export const NFTSlider = () => {
    return(
        <div className="nft-slider">
            <div className="nft-track">
                <img src={ghost} alt="ghost"/>
                <img src={chef} alt="chef"/>
                <img src={shipCaptain} alt="shipCaptain"/>
                <img src={monster1} alt="monster1"/>
                <img src={zombie} alt="zombies"/>
                <img src={runner} alt="runner"/>
                <img src={monster2} alt="monster2"/>
                <img src={swimer} alt="swimer"/>
                <img src={conter} alt="conter"/>
                <img src={monster3} alt="monster3"/>

                <img src={ghost} alt="ghost"/>
                <img src={chef} alt="chef"/>
                <img src={shipCaptain} alt="shipCaptain"/>
                <img src={monster1} alt="monster1"/>
                <img src={zombie} alt="zombies"/>
                <img src={runner} alt="runner"/>
                <img src={monster2} alt="monster2"/>
                <img src={swimer} alt="swimer"/>
                <img src={conter} alt="conter"/>
                <img src={monster3} alt="monster3"/>
            </div>
        </div>
    )
}