import item1 from "../../../shared/assets/png/collectibles.png"
import item2 from "../../../shared/assets/png/art.png"
import item3 from "../../../shared/assets/png/photography.png"
import "./BrowseByCollections.css"
import {Button} from "../../ui/button/Button.tsx";

export const BrowseByCollections = () => {
    return (
        <>
            <div className="container">
                <div className="browse-column">
                    <div className="browse-header">
                        <p>Browse by Collections</p>
                    </div>
                    <div className="browse-collections">
                        <div className="browse-item">
                            <img src={item1} alt="collectibles"/>
                            <p>Collectibles</p>
                        </div>
                        <div className="browse-item">
                            <img src={item2} alt="art" />
                            <p>Art</p>
                        </div>
                        <div className="browse-item">
                            <img src={item3} alt="photography" />
                            <p>Photography</p>
                        </div>
                    </div>

                    <Button title="View all" variant="secondary" />
                </div>
            </div>
        </>
    )
}