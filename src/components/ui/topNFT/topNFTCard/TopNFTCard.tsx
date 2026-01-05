import view from "../../../../shared/assets/svg/view.svg"
import cart from "../../../../shared/assets/svg/cart.svg"
import "./TopNFTCard.css"

export const TopNFTCard = ({nft}: any) => {
    return (
        <div className="nft-card">

            <div className="nft-img">
                <img src={nft.img} alt="foto"/>
            </div>

            <div className="nft-info">

                <div className="nft-info-title">
                    <p>{nft.title}</p>
                    <p>{nft.nftId}</p>
                </div>

                <div className="nft-info-btns">
                    <div className="view">
                        <img src={view} alt="view"/>
                    </div>

                    <div className="cart">
                        <img src={cart} alt="cart"/>
                    </div>
                </div>
            </div>
        </div>
    )
}