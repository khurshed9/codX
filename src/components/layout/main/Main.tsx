import {Hero} from "../../content/hero/Hero.tsx";
import {NFTSlider} from "../../content/nftSlider/NFTSlider.tsx";
import {AboutSection} from "../../content/aboutSection/AboutSection.tsx";
import {WorkSection} from "../../content/workSection/WorkSection.tsx";
import {JoinUsSection} from "../../content/joinUsSection/JoinUsSection.tsx";
import {BrowseByCollections} from "../../content/browseByCollections/BrowseByCollections.tsx";
import {TopNFT} from "../../content/topNFT/TopNFT.tsx";
import {Faq} from "../../content/faq/Faq.tsx";


export const Main = () => {
    return (
        <main>
            <Hero/>
            <NFTSlider/>
            <AboutSection/>
            <WorkSection/>
            <JoinUsSection/>
            <BrowseByCollections/>
            <TopNFT/>
            <Faq/>
        </main>
    );
}