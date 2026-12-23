import React from 'react';
import Schools from '../models/schools';

export default function Education() {
    return (
        <div>
            <section className="resume-section" id="education" tabIndex={-1} aria-labelledby="education-heading">
                <div className="resume-section-content">
                    <h2 className="mb-4" id="education-heading">Education</h2>
                    {Schools.map((details, index) => <School key={index} {...details} />)}
                </div>
            </section>
            <hr className="m-0" />
        </div>
    );
};

function School({ school, degree, date, gpa, honor }) {
    return (
        <div className="portfolio-school mb-3">
            <div className="flex-grow-1">
                <h3 className="mb-0">{school}</h3>
                <div className="subheading mb-2">{degree}</div>
                <p className="portfolio-role-date">{date}</p>
                <p>GPA: {gpa}</p>
                <p>{honor}</p>
            </div>
        </div>
    );
};
