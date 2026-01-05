import {nfts} from "../../../../shared/constance/NFTs.ts";
import {TopNFTCard} from "../topNFTCard/TopNFTCard.tsx";
import "./TopNFTFilter.css"

export const TopNFTFilter = () => {
    return (
        <div className="nft-list">
            {nfts.slice(0, 6).map((n) => (
                <TopNFTCard
                    key={n.id}
                    nft={n}
                />
            ))}
        </div>
    )
}