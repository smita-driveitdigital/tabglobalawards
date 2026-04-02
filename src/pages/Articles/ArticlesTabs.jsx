import { useState } from "react";
import "./ArticlesTabs.css";
import { Col, Container, Row } from "reactstrap";
import { CalendarDays } from 'lucide-react';

export default function ArticlesTabs() {
  const [activeTab, setActiveTab] = useState("events");

  const tabContent = {
    events: [
      { image: "https://thebankingacademy.com/uploads/images/TBA-Shanghai%202026-SM-V3_Web_Thumb_700x490.png", title: "Shanghai AI Study Tour & Retreat 2026", date: "9-13 March 2026" },
      { image: "https://thebankingacademy.com/uploads/files/TBA-Shanghai%202026350x245.webp.webp", title: "Shanghai International AI Finance Summit 2026", date: "12-13 March 2026" },
      { image: "https://thebankingacademy.com/uploads/files/asia-2026-thumb.webp", title: "Building the AI Bank Bootcamp Asia 2026", date: "11-12 May 2026" },
      { image: "https://thebankingacademy.com/uploads/files/TAB%20-%20SUMMIT%202026_SM_Web_Thumb_700x490.png.png", title: "The Asian Banker Summit 2026", date: "13-14 May 2026" },
      { image: "https://thebankingacademy.com/uploads/images/Silicon%20Valley%20AI%20Study%20Tour%202026-Thumbnails.png", title: "Silicon Valley AI Study Tour 2026", date: "3-7 August 2026" },
    ],
    Publication: [
      { image: "https://www.theasianbanker.com/public/images/publication/15083.jpg" },
     
    ],
  };

  return (
    
      <div className="articles-section">
        <div className="container">
      <h4 className="subtitle">AWARDS CATEGORIES</h4>
      <h2 className="title">Celebrating Brilliance Across Every Domain</h2>

      {/* Tabs */}
      <div className="articles-block">
      <div className="tabs">
        <button
          className={`btn-ns ${activeTab === "events" ? "active" : ""}`}
          onClick={() => setActiveTab("events")}
        >
          Attend Our Next Event
        </button>

        <button
          className={`btn-ns ${activeTab === "Publication" ? "active" : ""}`}
          onClick={() => setActiveTab("Publication")}
        >
          Publication
        </button>

        
      </div>

      {/* Content */}
      <div className="articles-cards">
        
  <Row>
    {activeTab === "events" &&
      tabContent.events.map((item, index) => (
        <Col key={index} className="mb-4" lg="4" md="6" sm="12">
          <div className="card h-100 overflow-hidden">
            <div className="">
              <img className="w-100" src={item.image} alt="event" />
            </div>
            <div className="event-det text-center">
              <p className="article-date d-flex align-items-center justify-content-center gap-1 mb-2">
              <CalendarDays size={13} />
              {item.date}
            </p>
            <h5 className="articles-title">{item.title}</h5>
            </div>
          </div>
        </Col>
      ))}

    {activeTab === "Publication" &&
      tabContent.Publication.map((item, index) => (
        <Col key={index} className="mb-3" lg="4" md="6" sm="12">
          <div className="card h-100 p-0 overflow-hidden">
            <img src={item.image} className="img-fluid" alt="publication" />
          </div>
        </Col>
      ))}
  </Row>


      </div>
      </div>
      </div>
    </div>
    
    
  );
}

