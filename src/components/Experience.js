import React from "react";
import Jobs from "../models/jobs.js";

export default function Experience() {
    return (
        <>
            <section className="resume-section portfolio-compact" id="experience" tabIndex={-1} aria-labelledby="experience-heading">
                <div className="resume-section-content">
                    <h2 className="mb-4" id="experience-heading">Experience</h2>
                    {Jobs.map((job) => (
                        <article className="portfolio-employer" key={job.company}>
                            <h3>{job.company}</h3>
                            <ul className="portfolio-roles">
                                {job.roles.map(({ title, date }) => (
                                    <li key={title}>
                                        <span className="portfolio-role-title">{title}</span>
                                        <span className="portfolio-role-date">{date}</span>
                                    </li>
                                ))}
                            </ul>
                            <ul className="portfolio-highlights">
                                {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>
            <hr className="m-0" />
        </>
    );
}
