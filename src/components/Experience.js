import React from "react";
import Jobs from "../models/jobs.js";

function Role({ title, date }) {
    return (
        <div className="portfolio-role-line">
            <span className="portfolio-role-title">{title}</span>
            <span className="portfolio-role-date">{date}</span>
        </div>
    );
}

export default function Experience() {
    return (
        <>
            <section className="resume-section portfolio-compact" id="experience" tabIndex={-1} aria-labelledby="experience-heading">
                <div className="resume-section-content">
                    <h2 className="mb-3" id="experience-heading">Experience</h2>
                    {Jobs.map((job) => (
                        <article className="portfolio-employer" key={job.company}>
                            <h3>{job.company}</h3>
                            <Role {...job.roles[0]} />
                            {job.roles.length > 1 ? (
                                <>
                                    <p className="portfolio-experience-summary">{job.summary}</p>
                                    <details className="portfolio-experience-details">
                                        <summary>Career timeline &amp; highlights</summary>
                                        <ul className="portfolio-roles">
                                            {job.roles.map((role) => (
                                                <li key={role.title}><Role {...role} /></li>
                                            ))}
                                        </ul>
                                        <ul className="portfolio-highlights">
                                            {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                                        </ul>
                                    </details>
                                </>
                            ) : (
                                <p className="portfolio-experience-summary">{job.highlights[0]}</p>
                            )}
                        </article>
                    ))}
                </div>
            </section>
            <hr className="m-0" />
        </>
    );
}
