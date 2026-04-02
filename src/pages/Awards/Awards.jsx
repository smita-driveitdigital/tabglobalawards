import { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import "./Awards.css";
import { Check } from 'lucide-react';

export default function Awards() {

  const AwardsData = [
    {
    title: "Leadership Achievement Awards",
    points: [
      "The William “Bill” Seidman Lifetime Achievement in Leadership",
      "The Asian Banker Leadership Achievement Awards for the Asia Pacific region",
      "The Best Managed Bank Awards",
      "The Promising Young Bankers Awards",
    ],
  },
  {
    title: "Business Achievement Awards",
    points: [
      "Transaction Banking Awards",
      "Technology Innovation Awards",
      "Excellence in Retail Financial Services Awards",
      "Risk Management Awards",
      "Financial Markets Awards",
      "Regulation and Supervision Awards",
      "Bankers’ Choice Awards",
    ],
  },
  {
    title: "Country Awards",
    points: [
      "China Country Awards",
      "Middle East & Africa Awards",
      "Indonesia Country Awards",
      "Korea Country Awards",
      "Philippine Country Awards",
      "Taiwan Country Awards",
      "Thailand Country Awards",
      "Vietnam Country Awards",
      "West Africa Country Awards",
    ],
  },
  {
    number: "4",
    title: "Private Banking and Wealth Management Awards",
    points: [
      "China Private Banking and Wealth Management Awards",
    ],
  },
];

  return (
    
      <div className="awards-section">
        <div className="container">
      <h4 className="subtitle">AWARDS CATEGORIES</h4>
      <h2 className="title">Celebrating Brilliance Across Every Domain</h2>

      
        <div className="all-awards">
          <Row>
            {AwardsData.map((award, index) => (
            <Col key={index} className="mb-3" lg="3" md="6" sm="12">
            <div className="awards-card">
              <div className="awards-header">
                <h3>{award.title}</h3>
                
              </div>

              <ul className="p-0 list-unstyled d-flex flex-column gap-3">
                {award.points.map((point, i) => (
                  <li key={i} className="awards-point d-flex  gap-2" ><span><Check size={16}/></span>{point}</li>
                ))}
              </ul>
            </div>
            </Col>
          ))}
          </Row>
        </div>
      </div>
    </div>
    
    
  );
}

