import nft from "../../../shared/assets/png/employees.png"
import {Button} from "../../ui/button/Button.tsx";
import "./JoinUsSection.css"


export const JoinUsSection = () => {
    return (
        <div className="join-us">
            <div className="container">
                <div className="join-us-content">
                    <p>Join Us and Discover our most precious NFT</p>
                    <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna at</p>
                    <Button title="View on OpenSea" variant="about" />
                </div>
            </div>

            <div className="nft-banner">
                <img src={nft} alt="nft-banners"/>
            </div>
        </div>
    )
}