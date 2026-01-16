import { LeftBar } from '../../components/LeftBar/LeftBar';
import { Header } from '../../components/Header/Header';
import './pageNotFound.css';

export function PageNotFound() {

    return (
        <>
            <LeftBar/>
            
            <div className="main-page">
                <Header />
                <div className="lower-section">
                    <div className="page-not-found-container">
                        <div className="error-container">
                            Error 404: Page Not Found
                        </div>
                    </div>
                </div>
                
            </div>
            
        </>
            
    )
};