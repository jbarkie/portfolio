import React from 'react';
import badlands from '../images/badlands.jpg'

export default function Interests() {
    return (
        <div>
        <section className="resume-section" id="interests" tabIndex={-1} aria-labelledby="interests-heading">
            <div className="interests-copy">
                <div className="resume-section-content">
                    <h2 className="mb-3" id="interests-heading">Interests</h2>
                    <p>Outside work, I love playing guitar, collecting vinyl (recent favorite: <em>Mud Slide Slim and the Blue Horizon</em> by James Taylor), hiking, biking, snowboarding, and reading in my hammock.</p>
                </div>
            </div>
            <div className="interests-image">
                    <img src={badlands.src} alt="Badlands near my hometown in North Dakota." className='img-fluid'/>
            </div>
        </section>
        <hr className="m-0" />
        </div>
    );
};