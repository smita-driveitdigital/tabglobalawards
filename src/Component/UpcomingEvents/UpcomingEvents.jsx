import React from "react";
import "./UpcomingEvents.css";

const events = [
    {
        month: "May 2026",
        title: "Building the AI Bank Bootcamp Asia 2026",
        date: "11–12 May 2026",
        tag: "Bootcamp",
    },
    {
        month: "May 2026",
        title: "The Asian Banker Summit 2026",
        date: "13–14 May 2026",
        tag: "Summit",
    },
    {
        month: "August 2026",
        title: "Silicon Valley AI Study Tour 2026",
        date: "3–7 August 2026",
        tag: "Study Tour",
    },
    {
        month: "October 2026",
        title: "Building the AI Bank Bootcamp Africa 2026",
        date: "7–8 October 2026",
        tag: "Bootcamp",
    },
    {
        month: "October 2026",
        title: "Beijing AI Study Tour 2026",
        date: "19–23 October 2026",
        tag: "Study Tour",
    },
];

const UpcomingEvents = () => {
    return (
        <section className="events-section">
            <div className="container">

                <div className="section-eyebrow d-flex align-items-center">
                    <div className="section-eyebrow-line"></div>
                    <p className="subtitle">ATTEND OUR NEXT EVENT</p>
                </div>
                <h2 className="title">
                    Upcoming Events <span style={{ color: "var(--themeColor)" }}>2026</span>
                </h2>
                <div className="events-grid">
                    {events.map((event, index) => (
                        <div className="event-card" key={index}>
                            <p className="event-month">{event.month}</p>
                            <h3 className="event-title">{event.title}</h3>
                            <p className="event-start">{event.date}</p>
                            <span className="event-tag">{event.tag}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UpcomingEvents;