import './Homepage.css';
import { LeftBar } from "../../components/LeftBar/LeftBar"
import { Header } from "../../components/Header/Header"

export function  Homepage() {
    return (
        <div className="homepage">
            <LeftBar />
            <div className="main-page"> 
                <Header />
                <div className="lower-section">

                </div>
            </div>
        </div>
    )
}