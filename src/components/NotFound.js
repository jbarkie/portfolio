import React from "react";

export default function NotFound() {
    return (
        <main className="portfolio-not-found">
            <section className="resume-section">
                <div className="resume-section-content">
                    <h1 className="text-primary">
                        Oops!
                    </h1>
                    <p className="lead">
                        The page you are looking for does not exist.
                    </p>
                    <p className="lead">
                        <a className="text-primary" href="/">Go to the home page</a>
                    </p>
                </div>
            </section>
        </main>
    );
}