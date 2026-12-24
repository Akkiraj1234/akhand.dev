import "./sidePanel.css";


function CodeIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="m8 7-5 5 5 5" />
            <path d="m16 7 5 5-5 5" />
            <path d="m14 4-4 16" />
        </svg>
    );
}

function GitIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M7 4v12a4 4 0 0 0 4 4h2" />
            <path d="M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <path d="M17 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            <path d="M7 12c0 2 2 4 5 4h2" />
            <path d="m14 13 3 3-3 3" />
        </svg>
    );
}


function StarIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
        </svg>
    );
}

const profileStatsData = [
    { svg: <CodeIcon />, num: "17", label: "projects" },
    { svg: <GitIcon />, num: "1.2k+", label: "commits" },
    { svg: <StarIcon />, num: "18", label: "repos" }
];

const track = {
    title: "Execution Clap",
    artist: "TRAP CHICK",
    album: "2026",
    cover: "/song.png",
    progress: 42,
    duration: "3:24",
    currentTime: "1:26"
};

function Banner() {
    return (
        <section className="sidePanel-banner">
            <img src="/banner.png" alt="some" />
        </section>
    )
}

function Status() {
    return (
        <section className="sidePanel-status">
            <img
                src="/akki-small.png"
                className="sidePanel-status-avatar"
                alt="Akki"
            />
            <span className="sidePanel-status-indicator" />
            <div className="sidePanel-status-card">
                <span className="sidePanel-status-icon"><p>😞</p></span>
                <div className="sidePanel-status-track">
                    <p className="sidePanel-status-text">Life is shit !! :0</p>
                </div>
            </div>
        </section>
    );
}

function ProfileDetails() {
    return (
        <section className="sidePanel-profile">
            <p className="sidePanel-profile-name">Akhand Raj</p>
            <p className="sidePanel-profile-meta">Software Developer · he/him</p>
            <pre className="sidePanel-profile-bio">
                hey, i'm akki, 20 :)
                if something sparks my curiosity, i'll probably rabbit-hole it.

                novels · chess · sketching · coding · minecraft
            </pre>
        </section>
    );
}

function ProfileStats({ data }) {
    return (
        <section className="sidePanel-ProfileStats">
            {data.map(({ svg, num, label }) => (
                <div className="sidePanel-ProfileStats-card" key={label}>
                    <div className="sidePanel-ProfileStats-icon">{svg}</div>
                    <span className="sidePanel-ProfileStats-num">{num}</span>
                    <span className="sidePanel-ProfileStats-label">{label}</span>
                </div>
            ))}
        </section>
    )
}

function SpotifyCard() {
    return (
        <section className="sidePanel-spotify">

            {/* Album artwork */}
            <div className="sidePanel-spotify-artwork">
                <img
                    className="sidePanel-spotify-cover"
                    src="/song.png"
                    alt={`${track.title} album cover`}
                />

                <div className="sidePanel-spotify-brand">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.42a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.1-10.55-1.15.75.25 1.46.5 2.2.75a.75.75 0 0 1-.33-1.46c4.58-1.04 8.5-.6 11.66 1.33a.75.75 0 0 1 .25 1.03Zm1.47-3.26a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.55-11.97-1.39.94-.55.39-.55.55-1.8c4.36-1.32 9.78-.68 13.5 1.6.44.26.58.84.31 1.28Zm.13-3.4c-3.87-2.3-10.26-2.52-13.96-1.39a1.13 1.13 0 1 1-.66-2.16c4.25-1.29 11.31-1.04 15.77 1.61a1.13 1.13 0 0 1-1.15 1.94Z" />
                    </svg>
                </div>
            </div>

            {/* Song information */}
            <div className="sidePanel-spotify-content">

                <div className="sidePanel-spotify-track">
                    <div className="sidePanel-spotify-info">
                        <a href={track.songUrl} className="sidePanel-spotify-title">
                            {track.title}
                        </a>

                        <a href={track.artistUrl} className="sidePanel-spotify-artist">
                            {track.artist}
                        </a>
                    </div>

                    {/* Animated equalizer */}
                    <div className="sidePanel-spotify-wave">
                        <span />
                        <span />
                        <span />
                        <span />
                    </div>
                </div>

                {/* Progress bar */}
                <div className="sidePanel-spotify-progress">
                    <span>{track.currentTime}</span>

                    <div className="sidePanel-spotify-progress-track">
                        <div style={{ width: `${track.progress}%` }} />
                    </div>

                    <span>{track.duration}</span>
                </div>

            </div>
        </section>
    );
}

function ActionButton({ label, href = "#", icon = "↗" }) {
    return (
        <a
            href={href}
            className="sidePanel-action-button"
            target="_blank"
            rel="noopener noreferrer"
        >
            <span className="sidePanel-action-label">
                {label}
            </span>

            <span className="sidePanel-action-icon">
                {icon}
            </span>
        </a>
    );
}

function SidePanel() {
    return (
        <aside className="site-sidebar">
            <Banner />
            <Status />
            <ProfileDetails />
            <SpotifyCard />
            <ProfileStats data={profileStatsData} />
            <ActionButton
                label="Explore my projects"
                href="https://github.com/Akkiraj1234"
            />
        </aside >
    );
}

export default SidePanel;