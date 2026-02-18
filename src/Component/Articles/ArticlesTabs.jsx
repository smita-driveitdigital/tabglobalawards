import { useState } from "react";
import "./ArticlesTabs.css";
import { Col, Row } from "reactstrap";

export default function ArticlesTabs() {
  const [activeTab, setActiveTab] = useState("events");

  const tabContent = {
    events: [
      { title: "Shanghai AI Study Tour & Retreat 2026", date: "9-13 March 2026" },
      { title: "Shanghai International AI Finance Summit 2026", date: "12-13 March 2026" },
      { title: "Building the AI Bank Bootcamp Asia 2026", date: "11-12 May 2026" },
      { title: "The Asian Banker Summit 2026", date: "13-14 May 2026" },
      { title: "Silicon Valley AI Study Tour 2026", date: "3-7 August 2026" },
    ],
    Publication: [
      { title: "The Asian Banker Summit 2026", date: "13-14 May 2026" },
      { title: "Silicon Valley AI Study Tour 2026", date: "3-7 August 2026" },
    ],
    technology: [
      { title: "Best AI Security Project", desc: "Award for AI-driven cybersecurity projects." },
      { title: "Cloud Security Excellence", desc: "Recognises outstanding cloud security." },
    ],
  };

  return (
    <div className="awards-section">
      <h4 className="subtitle">AWARDS CATEGORIES</h4>
      <h2 className="title">Celebrating Brilliance Across Every Domain</h2>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "events" ? "active" : ""}
          onClick={() => setActiveTab("events")}
        >
          Individual Leadership Categories
        </button>

        <button
          className={activeTab === "Publication" ? "active" : ""}
          onClick={() => setActiveTab("Publication")}
        >
          Organisational Excellence
        </button>

        <button
          className={activeTab === "technology" ? "active" : ""}
          onClick={() => setActiveTab("technology")}
        >
          Project & Technology
        </button>
      </div>

      {/* Content */}
      <div className="cards">
        <Row>
          {tabContent[activeTab].map((item, index) => (
          <Col lg="3" md="6" sm="12" >
          <div key={index} className="card">
            <div>
              <img src="../../src/assets/icons/event-icon.png" />
            </div>
            <h5>{item.title}</h5>
            <p>{item.desc}</p>
          </div>
          </Col>
        ))}
        </Row>
      </div>
    </div>
    
  );
}

