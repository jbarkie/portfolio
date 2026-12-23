import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import headshot from '../images/headshot.jpg'
import SocialIcons from '../models/SocialIcons';

export default function About() {
    return (
        <div>
        <section className="resume-section" id="about" tabIndex={-1} aria-labelledby="about-heading">
            <div className="resume-section-content">
                <MobileProfilePicture />
                <MainHeading />
                <p className="portfolio-hero-role">Senior Software Developer</p>
                <p className="lead mb-5" id="about-p">
                I’m a full-stack developer at Progressive Insurance in Fort Collins, Colorado, building customer-facing software with Angular, TypeScript, C#, and .NET. My current work explores agentic AI, automation, and developer productivity. I’m a Colorado State University computer science graduate and enjoy mentoring developers and improving digital accessibility.
                </p>
                <div className="social-icons">
                    {SocialIcons.map((details, index) => <SocialMediaLinks key={index} {...details} />)}
                </div>
            </div>
        </section>
        <hr className="m-0" />
        </div>
    );
};

function SocialMediaLinks({ name, icon, href }) {
    return (
        <a className="social-icon" href={href} aria-label={name}>
            <FontAwesomeIcon icon={icon} aria-hidden="true" />
        </a>
    );
};

function MobileProfilePicture() {
    return (
        <div className="about-mobile-view">
            <img className="img-fluid img-profile rounded-circle mx-auto mb-2" src={headshot.src} alt="A headshot of Joe" />
        </div>
    );
};

function MainHeading() {
    return (
        <h1 className="portfolio-hero-heading" id="about-heading">
            Joe <span className="text-primary">Barkie</span>
        </h1>
    );
};
