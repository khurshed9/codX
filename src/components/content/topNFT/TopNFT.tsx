import {TopNFTFilter} from "../../ui/topNFT/topNFTFilter/TopNFTFilter.tsx";
import "./TopNFT.css"
import {Button} from "../../ui/button/Button.tsx";


export const TopNFT = () => {
    return (
        <>
            <div className="container">
                <div className="topnft-section">

                    <p>Top NFT</p>

                    <div className="topnft-cards">
                        <TopNFTFilter />
                    </div>

                    <Button title="View all" variant="secondary" />
                </div>
            </div>
        </>
    )
}