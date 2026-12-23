import React, { useEffect, useRef, useState } from 'react';
import headshot from '../images/headshot.jpg';

const sections = [
    ['about', 'About'],
    ['experience', 'Experience'],
    ['education', 'Education'],
    ['skills', 'Skills'],
    ['interests', 'Interests'],
];

export default function Sidebar() {
    const [expanded, setExpanded] = useState(false);
    const toggleRef = useRef(null);
    const navRef = useRef(null);

    function syncNavHeight() {
        if (!navRef.current) return;
        const height = Math.ceil(navRef.current.getBoundingClientRect().height);
        document.documentElement.style.setProperty("--portfolio-sticky-height", `${height}px`);
        if (!navRef.current.querySelector(".navbar-collapse.show")) {
            document.documentElement.style.setProperty("--portfolio-section-header-height", `${height}px`);
        }
    }

    useEffect(() => {
        syncNavHeight();
        const observer = new ResizeObserver(syncNavHeight);
        if (navRef.current) observer.observe(navRef.current);
        return () => {
            observer.disconnect();
            document.documentElement.style.removeProperty("--portfolio-sticky-height");
            document.documentElement.style.removeProperty("--portfolio-section-header-height");
        };
    }, []);

    function navigate(event, id) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        setExpanded(false);
        if (window.location.hash !== '#' + id) {
            window.history.pushState(null, '', '#' + id);
        }
        // Complete the collapse before giving focus to the section.
        requestAnimationFrame(() => {
            syncNavHeight();
            target.focus({ preventScroll: true });
            target.scrollIntoView();
        });
    }

    function handleKeyDown(event) {
        if (event.key === 'Escape' && expanded) {
            setExpanded(false);
            toggleRef.current?.focus();
        }
    }

    function handleBlur(event) {
        if (expanded && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            setExpanded(false);
        }
    }

    return (
        <nav ref={navRef} className="navbar navbar-expand-lg navbar-dark bg-primary" id="sideNav" aria-label="Portfolio" onKeyDown={handleKeyDown} onBlur={handleBlur}>
            <a className="navbar-brand" href="#about" onClick={(event) => navigate(event, 'about')} aria-label="Joe Barkie, About">
                <span className="d-none d-lg-block"><img className="img-fluid img-profile rounded-circle mx-auto mb-2" src={headshot.src} alt="" /></span>
                <span className="d-lg-none portfolio-mobile-brand">Joe Barkie</span>
            </a>
            <button ref={toggleRef} className="navbar-toggler" type="button" aria-controls="navbarResponsive" aria-expanded={expanded} aria-label="Toggle navigation" onClick={() => setExpanded(!expanded)}>
                <span className="navbar-toggler-icon" aria-hidden="true" />
            </button>
            <div className={'collapse navbar-collapse' + (expanded ? ' show' : '')} id="navbarResponsive">
                <ul className="navbar-nav">
                    {sections.map(([id, label]) => (
                        <li key={id} className="nav-item"><a className="nav-link" href={'#' + id} onClick={(event) => navigate(event, id)}>{label}</a></li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
