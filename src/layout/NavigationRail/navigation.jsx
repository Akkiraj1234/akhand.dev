import {
    House,
    FolderKanban,
    Activity,
    BookOpen,
    UserRound
} from "lucide-preact";

const navigationItems = [
    { label: "Home", href: "/", icon: House },
    { label: "Projects", href: "/projects", icon: FolderKanban },
    { label: "Activity", href: "/activity", icon: Activity },
    { label: "Blog", href: "/blog", icon: BookOpen },
    { label: "About", href: "/about", icon: UserRound }
];

function Navigation() {
    return (
        <aside className="navigation-rail">
            <a className="navigation-rail-logo" href="/" aria-label="Home">
                <img src="/transparent_logo_dark.svg" alt="" />
            </a>

            <nav className="navigation-rail-links">
                {navigationItems.map(({ label, href, icon: Icon }) => (
                    <a
                        key={label}
                        href={href}
                        className={`navigation-rail-link ${label === "Home" ? "active" : ""
                            }`}
                        aria-label={label}
                        title={label}
                    >
                        <Icon size={21} strokeWidth={1.8} />
                    </a>
                ))}
            </nav>

            <div className="navigation-rail-bottom">
                {/* Theme toggle will go here later */}
            </div>
        </aside>
    );
}

export default Navigation;