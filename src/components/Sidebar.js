import React, { useCallback, useEffect, useRef, useState } from 'react';
import headshot from '../images/headshot.jpg';

const sections = [
    ['about', 'About'],
    ['experience', 'Experience'],
    ['education', 'Education'],
    ['skills', 'Skills'],
    ['interests', 'Interests'],
];

// Chrome and Edge 140+ can track the current section natively with CSS.
// Check both the property and the selector, since we use each one.
function supportsNativeScrollspy() {
    return typeof CSS !== 'undefined'
        && CSS.supports('scroll-target-group: auto')
        && CSS.supports('selector(:target-current)');
}

export default function Sidebar() {
    const [expanded, setExpanded] = useState(false);
    // The id of the section currently in view, for aria-current (and the fallback highlight).
    const [currentId, setCurrentId] = useState(null);
    const [nativeScrollspy] = useState(supportsNativeScrollspy);
    const toggleRef = useRef(null);
    const navRef = useRef(null);
    const linksRef = useRef(null);
    const syncFrameRef = useRef(0);
    // Fallback only: keeps the highlight in place while a click or menu toggle moves the page.
    const holdHighlightRef = useRef(null);

    // Native: CSS highlights the link live via :target-current, but screen readers
    // can't see that, so copy it into aria-current once scrolling stops.
    // The browser updates :target-current while rendering a frame, after scrollend and
    // requestAnimationFrame callbacks run, so wait for the second frame to read it.
    const syncCurrentFromCss = useCallback(() => {
        cancelAnimationFrame(syncFrameRef.current);
        syncFrameRef.current = requestAnimationFrame(() => {
            syncFrameRef.current = requestAnimationFrame(() => {
                const link = linksRef.current?.querySelector('a:target-current');
                setCurrentId(link ? link.hash.slice(1) : null);
            });
        });
    }, []);

    useEffect(() => {
        if (nativeScrollspy) {
            syncCurrentFromCss();
            document.addEventListener('scrollend', syncCurrentFromCss);
            return () => {
                document.removeEventListener('scrollend', syncCurrentFromCss);
                cancelAnimationFrame(syncFrameRef.current);
            };
        }

        // Fallback for Firefox and Safari: a section is current when it crosses
        // the middle of the viewport. Position alone is wrong right after a click (a short
        // section may stop above the middle) or a menu toggle (which shifts the page), so
        // those hold the highlight until the page settles and the user scrolls again.
        let middleId = null;
        let held = false;
        let settleTimer = 0;
        const settle = () => {
            clearTimeout(settleTimer);
            settleTimer = 0;
        };
        const waitForSettle = () => {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(settle, 200);
        };
        const handleScroll = () => {
            if (!held) return;
            if (settleTimer) {
                waitForSettle();
                return;
            }
            held = false;
            if (middleId) setCurrentId(middleId);
        };
        holdHighlightRef.current = () => {
            held = true;
            waitForSettle();
        };
        const userScrollEvents = ['wheel', 'touchmove', 'keydown'];
        document.addEventListener('scroll', handleScroll, { passive: true });
        // Direct input means the user has taken over, so there is no need to wait.
        userScrollEvents.forEach((type) => document.addEventListener(type, settle, { passive: true }));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) middleId = entry.target.id;
            });
            if (middleId && !held) setCurrentId(middleId);
        }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
        sections.forEach(([id]) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => {
            observer.disconnect();
            document.removeEventListener('scroll', handleScroll);
            userScrollEvents.forEach((type) => document.removeEventListener(type, settle));
            clearTimeout(settleTimer);
            holdHighlightRef.current = null;
        };
    }, [nativeScrollspy, syncCurrentFromCss]);

    // The mobile menu is hidden while closed, so re-read the current link after it opens.
    useEffect(() => {
        if (nativeScrollspy && expanded) syncCurrentFromCss();
    }, [nativeScrollspy, expanded, syncCurrentFromCss]);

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
        if (holdHighlightRef.current) {
            holdHighlightRef.current();
            setCurrentId(id);
        }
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

    function toggleMenu() {
        holdHighlightRef.current?.();
        setExpanded(!expanded);
    }

    function handleKeyDown(event) {
        if (event.key === 'Escape' && expanded) {
            holdHighlightRef.current?.();
            setExpanded(false);
            toggleRef.current?.focus();
        }
    }

    function handleBlur(event) {
        if (expanded && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            holdHighlightRef.current?.();
            setExpanded(false);
        }
    }

    return (
        <nav ref={navRef} className="navbar navbar-expand-lg navbar-dark bg-primary" id="sideNav" aria-label="Portfolio" onKeyDown={handleKeyDown} onBlur={handleBlur}>
            <a className="navbar-brand" href="#about" onClick={(event) => navigate(event, 'about')} aria-label="Joe Barkie, About">
                <span className="d-none d-lg-block"><img className="img-fluid img-profile rounded-circle mx-auto mb-2" src={headshot.src} alt="" /></span>
                <span className="d-lg-none portfolio-mobile-brand">Joe Barkie</span>
            </a>
            <button ref={toggleRef} className="navbar-toggler" type="button" aria-controls="navbarResponsive" aria-expanded={expanded} aria-label="Toggle navigation" onClick={toggleMenu}>
                <span className="navbar-toggler-icon" aria-hidden="true" />
            </button>
            <div className={'collapse navbar-collapse' + (expanded ? ' show' : '')} id="navbarResponsive">
                <ul ref={linksRef} className="navbar-nav portfolio-scrollspy">
                    {sections.map(([id, label]) => {
                        const isCurrent = currentId === id;
                        return (
                            <li key={id} className="nav-item">
                                <a
                                    className={'nav-link' + (isCurrent && !nativeScrollspy ? ' target-current' : '')}
                                    href={'#' + id}
                                    aria-current={isCurrent ? 'true' : undefined}
                                    onClick={(event) => navigate(event, id)}
                                >
                                    {label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
