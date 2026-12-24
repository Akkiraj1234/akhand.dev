import "./sidePanel.css";


function Banner() {
    return (
        <div className="sidePanel-banner">
            <img src="/banner.png" alt="some" />
        </div>
    )
}

function SidePanel() {
    return (
        <aside className="site-sidebar">
            <Banner />
        </aside>
    );
}

export default SidePanel;