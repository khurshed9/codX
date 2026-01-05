import {Header} from "./header/Header.tsx";
import {Main} from "./main/Main.tsx";
import {Footer} from "./footer/Footer.tsx";


export const Layout = () => {
    return (
        <>
            <div className="layout">
                <Header />
            </div>

            <div>
                <Main />
            </div>

            <div>
                <Footer />
            </div>
        </>
    )
}