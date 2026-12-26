import Footer from "./components/Footer";
import SidePanel from "./sidePanel/sidePanel";
import Navigation from "./NavigationRail/navigation";

import "./MainLayout.css";

function MainLayout({ children }) {
    return (
        <div className="site-layout">
            <Navigation />

            <main className="site-main-panel">
                {children}
                <Footer />
            </main>

            <SidePanel />
        </div>
    );
}

export default MainLayout;