import React from "react";
import "./AwardsSection.css";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import leadership from "../../assets/icons/leadership.png";
import Bussiness from "../../assets/icons/business-award.png";
import country from "../../assets/icons/country-award.png"

const AwardsSection = () => {

  const awardList = [
    {
      title: "Leadership Achievement Awards",
      icon: leadership,
      items: [
        {
          name: "The William “Bill” Seidman Lifetime Achievement in Leadership",
          link: "/william-bill-seidman-lifetime-achievement-leadership",
        },
        {
          name: "The Asian Banker Leadership Achievement Awards for the Asia Pacific region",
          link: "/asian-banker-leadership-achievement-awards-apac",
        },
        {
          name: "The Best Managed Bank Awards",
          link: "/best-managed-bank-awards",
        },
        {
          name: "The Promising Young Bankers Awards",
          link: "/promising-young-bankers-awards",
        },
      ],
    },
    {
      title: "Business Achievement Award",
      icon: Bussiness,
      items: [
        {
          name: "Global Excellence in Retail Finance Awards",
          link: "/retail-finance-awards",
        },
        {
          name: "Global AI Excellence Awards",
          link: "/ai-excellence-awards",
        },
        {
          name: "Regulation and Supervision Awards",
          link: "/regulation-supervision-awards",
        },
        {
          name: "Risk Management Awards",
          link: "/risk-management-awards",
        },
        {
          name: "Financial Technology Innovation Awards",
          link: "/fintech-innovation-awards",
        },
        {
          name: "Global Transaction Finance Awards",
          link: "/transaction-finance-awards",
        },
        {
          name: "Green and Sustainable Finance Awards",
          link: "/sustainable-finance-awards",
        },
      ],
    },
    {
      title: "Country/Regional Awards",
      icon: country,
      items: [
        {
          name: "China Awards",
          link: "/china-awards",
        },
        {
          name: "Hong Kong Awards",
          link: "/hong-kong-awards",
        },
        {
          name: "Indonesia Awards",
          link: "/indonesia-awards",
        },
        {
          name: "Korea Awards",
          link: "/korea-awards",
        },
        {
          name: "Malaysia Awards",
          link: "/malaysia-awards",
        },
        {
          name: "Middle East & Africa Awards",
          link: "/middle-east-africa-awards",
        },
        {
          name: "Philippines Awards",
          link: "/philippines-awards",
        },
        {
          name: "Sri Lanka Awards",
          link: "/sri-lanka-awards",
        },
        {
          name: "Taiwan Awards",
          link: "/taiwan-awards",
        },
        {
          name: "Thailand Awards",
          link: "/thailand-awards",
        },
        {
          name: "Vietnam Awards",
          link: "/vietnam-awards",
        },
        {
          name: "West Africa Awards",
          link: "/west-africa-awards",
        },
      ],
    }
  ];


  return (
    <>
      {/* HEADER */}
      <div className="section-header text-center">
        <div className="section-eyebrow d-flex align-items-center justify-content-center">
          <div className="section-eyebrow-line"></div>
          <span>Recognition Programmes</span>
          <div className="section-eyebrow-line"></div>
        </div>

        <h2 className="section-title">
          Three Pillars of <em>Award Excellence</em>
        </h2>
      </div>

      {/* CARDS */}
      <section className="awards-section container">
        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="award-card">
              <span className="award-number">01</span>
              <div class="cat-icon">
                <img src={awardList[0].icon} alt={awardList[0].title} />
              </div>
              <div className="award-card-title">
                {awardList[0].title}
              </div>

              <ul className="award-list">
                {awardList[0].items.map((item, index) => (
                  <li className="position-relative" key={index}>
                    <Link to={item.link}>{item.name}</Link>
                  </li>
                ))}
              </ul>

              <div className="award-card-footer">
                <Link style={{gap: "6px"}} className="d-flex me-2 " to="/leadership-awards">Learn More <MoveRight size={18} /></Link>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="award-card">
              <span className="award-number">02</span>
              <div class="cat-icon">
                <img src={awardList[1].icon} alt={awardList[0].title} />
              </div>
              <div className="award-card-title">
                {awardList[1].title}
              </div>

              <ul className="award-list">
                {awardList[1].items.map((item, index) => (
                  <li className="position-relative" key={index}>
                    <Link to={item.link}>{item.name}</Link>
                  </li>
                ))}
              </ul>

              <div className="award-card-footer">
                <Link style={{gap: "6px"}} className="d-flex me-2"  to="/business-awards">Learn More <MoveRight size={18} /></Link>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="award-card">
              <span className="award-number">03</span>
              <div class="cat-icon">
                <img src={awardList[2].icon} alt={awardList[0].title} />
              </div>
              <div className="award-card-title">
                {awardList[2].title}
              </div>
              <div className="region-grid ">
                {awardList[2].items.map((item, index) => (
                  <div className="mega-links">
                    <div key={index} className="region-item link-text text-center ">
                      <Link className="country-list" to={item.link}>{item.name}</Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* <ul className="award-list">
                {awardList[2].items.map((item, index) => (
                  <li className="position-relative" key={index}>
                    <Link to={item.link}>{item.name}</Link>
                  </li>
                ))}
              </ul> */}

              <div className="award-card-footer">
                <Link style={{gap: "6px"}} className="d-flex" to="/regional-awards">Learn More <MoveRight size={18} /></Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default AwardsSection;