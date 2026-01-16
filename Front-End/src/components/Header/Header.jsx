import './Header.css';

export function Header() {


    
    return (
        <>
            <div className="header-container">
                <div className="left-side">
                    <h1>Welcome! User</h1>
                </div>
                <div className="right-side">
                    <button className="logout-button">
                        Log Out
                    </button>
                </div>
            </div>
        </>
    )
}