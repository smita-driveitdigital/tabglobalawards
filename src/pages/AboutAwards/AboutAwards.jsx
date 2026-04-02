import React, {useState} from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./AboutAwards.css";
import awardImg from "../../assets/banner-bg/award-trophy.png"
// import awardImg from "../assets/award.png"; // adjust image path

const AboutAwards = () => {
  const [showMore, setShowMore] = useState(false);
  return (
    <section className="about-awards-section">
      <Container className="aboutBg position-relative">
        <Row className="align-items-center">
          
          {/* Left Image */}
          <Col lg={7} md={12}>
            <h2 className="about-title">
              THE ASIAN BANKER AWARDS PROGRAMMES
            </h2>
            <p><em>The Asian Banker runs the most prestigious awards programmes in the industry covering the
               full spectrum of topics and areas that constitute the financial services.</em></p>

            <p className="about-text">
              The reason for the prestigious nature of The Asian Banker awards is the independence, rigor, impartiality
               and transparency of the evaluation process. The award programmes are run by a team or research managers who conduct
                extensive desk and field research, including many hours of interviews with short listed candidates. 
              Each programme is predicated by a clear methodology and transparent score cards which are published and shared with the Industry
            </p>
             <div className={`hidden-content ${showMore ? "show" : ""}`}>
              <p className="about-text">
              Each programme has a distinguished Council of Advisors that provide independent
               validation. In this manner we ensure our award reflect the developments of the Industry and identify benchmarks and best practices
               that are useful for the industry, going forward. Please refer to our Commitment to Integrity Statement.</p>
            
            <p className="about-text">You cannot buy an Asian banker award. The award evaluation process is kept as neutral
                 as possible and we cover all players on a neutral basis. We do expect winning banks to support the programmes
                  by investing in the post event marketing collateral. These are designed for the benefit of the winners 
                  and in some measure, enable us to underwrite the cost of researchers working independently for a period of
                   six months without any income in the process. This has become the most viable model to fund the programme as 
                   it enables us to include players who are not necessarily our clients, at the same time being fair to all
                    in the market place. The continued support and participation of the industry is necessary to keep the programme viable.
                 Awards given to individuals and governments are not funded in any way.</p>
               </div>

                <Button
            variant="warning"
            className="btn-ns mt-3"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Read Less" : "Read More"}
          </Button>


          </Col>
          <Col lg={5} md={12} className="text-center mb-4 mb-lg-0">
            <div className="awardTrophy">
              <img
              src={awardImg}
              alt="Global Fintech Awards"
              className="img-fluid award-image"
            />
            </div>
          </Col>

          {/* Right Content */}
          

        </Row>
      </Container>
    </section>
  );
};

export default AboutAwards;