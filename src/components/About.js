import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import headshot from '../images/headshot.jpg'
import SocialIcons from '../models/SocialIcons';

export default function About() {
    return (
        <div>
        <section className="resume-section" id="about">
            <div className="resume-section-content">
                <MobileProfilePicture />
                <MainHeading />
                <p className="lead mb-5" id="about-p">
                I am a Senior Software Developer at Progressive Insurance based in Fort Collins, Colorado. I design and deliver full-stack features for the direct-to-consumer insurance quoting platform using Angular, TypeScript, C#, and .NET. My work also focuses on agentic AI, automation, developer productivity, and digital accessibility. I graduated from Colorado State University in December 2023 with a degree in Computer Science, and enjoy mentoring early-career developers and exploring ways to make software development more efficient and enjoyable.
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
            <FontAwesomeIcon icon={icon} />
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
        <h1>
            Hello, I'm <br className="about-mobile-view" />
            <span className="text-primary">
                <p className="typewrite" data-period="2000" data-type='[ " Joe Barkie.", " a senior software developer.", " a Colorado State alum.", " pleased to meet you!"]'>
                <span className="wrap"></span>
                </p>
            </span>
        </h1>
    );
};
