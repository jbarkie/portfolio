import React from 'react';

const groups = [
    ['Full-stack development', 'Angular, TypeScript, C#, .NET, ASP.NET MVC, SQL Server, React'],
    ['AI & automation', 'Agentic AI, RAG, workflow automation, developer tooling'],
    ['Engineering practices', 'Accessibility (WCAG), automated testing, Git, Docker, Agile'],
];

export default function Skills() {
    return (
        <>
            <section className="resume-section portfolio-compact" id="skills" tabIndex={-1} aria-labelledby="skills-heading">
                <div className="resume-section-content">
                    <h2 className="mb-4" id="skills-heading">Core skills</h2>
                    <dl className="portfolio-skill-groups">
                        {groups.map(([name, items]) => (
                            <div key={name} className="portfolio-skill-group">
                                <dt>{name}</dt>
                                <dd>{items}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
            <hr className="m-0" />
        </>
    );
}
