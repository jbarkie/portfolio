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
                                        <div className="portfolio-disclosure-group">
                                            <h4>Earlier roles</h4>
                                            <ul className="portfolio-roles" role="list">
                                                {job.roles.slice(1).map((role) => (
                                                    <li key={role.title}><Role {...role} /></li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="portfolio-disclosure-group">
                                            <h4>Selected highlights</h4>
                                            <ul className="portfolio-highlights">
                                                {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                                            </ul>
                                        </div>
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
