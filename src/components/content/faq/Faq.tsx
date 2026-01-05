import arrow from "../../../shared/assets/svg/arrow.svg"
import "./Faq.css"

export const Faq = () => {
    return (
        <>
            <div className="container">
                <div className="faq-section">
                    <p>Faq</p>
                    <div className="faq-desc">
                        <div className="desc-item">
                            <p>Donec posuere massa nec arcu scelerisque, blandit mattis justo blandit</p>
                            <img src={arrow} alt="arrow"/>
                        </div>
                        <div className="desc-item">
                            <p>Quisque at justo semper, faucibus eros sit amet, scelerisque lorem.</p>
                            <img src={arrow} alt="arrow"/>
                        </div>
                        <div className="desc-item">
                            <p>Nulla eget justo at eros varius consequat.</p>
                            <img src={arrow} alt="arrow"/>
                        </div>
                        <div className="desc-item">
                            <p>Vivamus non nibh quis massa laoreet semper et eu quam</p>
                            <img src={arrow} alt="arrow"/>
                        </div>
                        <div className="desc-item">
                            <p>Morbi quis nisi tempus, mollis turpis ut, mollis massa.</p>
                            <img src={arrow} alt="arrow"/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}