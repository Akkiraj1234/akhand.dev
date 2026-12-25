import Header from "./components/Header";
import Footer from "./components/Footer";
import SidePanel from "./sidePanel/sidePanel";

import "./MainLayout.css";

function MainLayout({ children }) {
    return (
        <div className="site-layout">
            <div className="site-main-panel">
                <Header />
                {children}
                <Footer />
            </div>

            <SidePanel />
        </div>
    );
}

export default MainLayout;