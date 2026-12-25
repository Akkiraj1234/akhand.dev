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
function BlueskyIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M5.5 3.5C8.1 5.4 10.9 9.2 12 11.2c1.1-2 3.9-5.8 6.5-7.7 1.9-1.4 5-2.5 5 1 0 .7-.4 5.7-.7 6.5-.9 2.8-4.1 3.5-7 3 5  .9 6.3 3.8 3.5 6.7-5.3 5.4-7.6-1.4-8.2-3.1-.1-.3-.2-.5-.2-.5s-.1.2-.2.5c-.6 1.7-2.9 8.5-8.2 3.1-2.8-2.9-1.5-5.8 3.5-6.7-2.9.5-6.1-.2-7-3C-1.3 10.2-1.7 5.2-1.7 4.5c0-3.5 3.1-2.4 5-1Z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
        </svg>
    );
}

function ThreadsIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.2 2 3 5.8 3 11.8c0 6.3 3.3 10.2 9.1 10.2 5 0 8.1-2.8 8.1-7.1 0-3.4-1.8-5.6-5.1-6.4-.5-2.1-1.8-3.2-3.8-3.2-2.2 0-3.7 1.4-3.9 3.4h2.1c.2-.9.8-1.4 1.8-1.4.9 0 1.5.4 1.8 1.3-.4 0-.8-.1-1.2-.1-3.4 0-5.5 1.8-5.5 4.5 0 2.4 1.8 4 4.3 4 2.6 0 4.4-1.5 4.6-4.1 1.1.7 1.7 1.8 1.7 3.4 0 3.1-2.2 5-6 5-4.5 0-7-3.1-7-8.5C5 7 7.4 4 12 4c3.5 0 5.8 1.7 6.8 5l2-.6C19.6 4.3 16.5 2 12 2Zm-.2 13.1c-1.4 0-2.2-.7-2.2-1.8 0-1.5 1.3-2.4 3.4-2.4.5 0 .9 0 1.3.1.1 2.7-1 4.1-2.5 4.1Z" />
        </svg>
    );
}

function GitHubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 2.1 3.4 1.5.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.1a10.8 10.8 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 18H5V9h3v9ZM6.5 7.8a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 18h-3v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V18h-3V9h2.9v1.2h.1a3.2 3.2 0 0 1 2.8-1.5c3 0 3.5 2 3.5 4.5V18Z" />
        </svg>
    );
}

function RedditIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.8 3.2a1.7 1.7 0 1 0-1.6 2.2l1 0.2-.8 3.7a13.7 13.7 0 0 0-7.2 2.2 2.4 2.4 0 1 0-2.5 4 4.8 4.8 0 0 0-.1 1c0 3.2 3.8 5.8 8.4 5.8s8.4-2.6 8.4-5.8a4.8 4.8 0 0 0-.1-1 2.4 2.4 0 1 0-2.5-4 13.7 13.7 0 0 0-5.3-2.1l.7-3.2 2.2.4a1.7 1.7 0 1 0-.6-1.7l-2.8-.5-.9-.2a1.7 1.7 0 0 0-1.6-1Zm-5.1 9.9a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm4.6 0a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm-4.9 4.1a5.5 5.5 0 0 0 5.2 0 .5.5 0 0 1 .5.9 6.5 6.5 0 0 1-6.2 0 .5.5 0 0 1 .5-.9Z" />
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

const socials = [
    {
        name: "Instagram",
        url: "https://instagram.com/bored_akki",
        icon: <InstagramIcon />
    },
    {
        name: "Threads",
        url: "https://www.threads.net/@bored_akki",
        icon: <ThreadsIcon />
    },
    {
        name: "GitHub",
        url: "https://github.com/Akkiraj1234",
        icon: <GitHubIcon />
    },
    {
        name: "LinkedIn",
        url: "https://linkedin.com/in/akhadnraj_dev",
        icon: <LinkedInIcon />
    },
    {
        name: "Bluesky",
        url: "https://bsky.app/profile/bored-akki.bsky.social",
        icon: <BlueskyIcon />
    },
    {
        name: "Reddit",
        url: "https://reddit.com/u/bored_akki",
        icon: <RedditIcon />
    }
];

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

import { useEffect, useRef } from "react";

function SocialMediaButtons() {
    const scrollRef = useRef(null);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const handleWheel = (e) => {
            // leave sideways trackpad swipes and ctrl+zoom alone
            if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

            const maxScroll = el.scrollWidth - el.clientWidth;
            const canScroll =
                (e.deltaY < 0 && el.scrollLeft > 0) ||
                (e.deltaY > 0 && el.scrollLeft < maxScroll - 1);

            if (!canScroll) return; // at the ends, let the page scroll

            e.preventDefault();
            el.scrollLeft += e.deltaY;
        };

        // React's onWheel can't preventDefault, so add the listener manually
        el.addEventListener("wheel", handleWheel, { passive: false });
        return () => el.removeEventListener("wheel", handleWheel);
    }, []);

    return (
        <section className="sidePanel-socials">
            <div className="sidePanel-socials-content" ref={scrollRef}>
                {socials.map(({ name, url, icon }) => (
                    <a
                        key={name}
                        href={url}
                        className="sidePanel-social-button"
                        aria-label={name}
                        title={name}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {icon}
                    </a>
                ))}
            </div>
        </section>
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
            <SocialMediaButtons />
            <ActionButton
                label="Explore my projects"
                href="https://github.com/Akkiraj1234"
            />
        </aside >
    );
}

export default SidePanel;