import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Navbar.css";
import logo from "../../assets/logo/logo.png";
import { CalendarDays } from 'lucide-react';
import "bootstrap-icons/font/bootstrap-icons.css";

const Navbar = () => {


  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [closing, setClosing] = useState(false);

  const closeMenu = () => {
    setClosing(true);
    setTimeout(() => {
      setMobileOpen(false);
      setClosing(false);
    }, 300);
  };

  // ===== AWARDS DATA =====
  const homeMenu = [
    {
      items: [
        "The Asian Banker Awards Programme",
        "The Asian Banker",
        "The Asian Banker Forums",
      ],
    }
  ]
  const awardsMenu = [
    {
      sections: [
        {
          title: "Leadership Achievement",
          items: [
            "The Leadership Achievement Awards",
            // 'William "Bill" Seidman Lifetime Achievement',
            // "Best Managed Bank Awards",
            // "Promising Young Bankers Awards",
          ],
        },
        {
          title: "Financial Markets",
          items: ["Financial Markets Awards"],
        },
      ],
    },
    {
      title: "Banking ",
      items: [
        "Global Excellence in Retail Finance Awards ",
        "Global AI Excellence Awards ",
        "Regulation and Supervision Awards",
        "Risk Management Awards",
        "Financial Technology Innovation Awards",
        "Global Transaction Finance Awards",
        "Green and Sustainable Finance Awards",
      ],
    },
    {
      title: "Country/Territory/Regional Awards",
      items: [
        { flag: "CN", name: "China" },
        { flag: "HK", name: "Hong Kong" },
        { flag: "ID", name: "Indonesia" },
        { flag: "KR", name: "Korea" },
        { flag: "MY", name: "Malaysia" },
        { flag: "🌍", name: "Middle East & Africa" },
        { flag: "PH", name: "Philippines" },
        { flag: "LK", name: "Sri Lanka" },
        { flag: "TW", name: "Taiwan" },
        { flag: "TH", name: "Thailand" },
        { flag: "VN", name: "Vietnam" },
        { flag: "🌎", name: "West Africa" },
      ],
    },
  ];

  // ===== EVENTS DATA =====
  // const eventsMenu = [
  //   {
  //     title: "Upcoming Events",
  //     items: [
  //       {
  //         date: "11–12 May",
  //         title: "Building the AI Bank Bootcamp Asia 2026",
  //         type: "BOOTCAMP",
  //       },
  //       {
  //         date: "13–14 May",
  //         title: "The Asian Banker Summit 2026",
  //         type: "SUMMIT",
  //       },
  //     ],
  //   },
  //   {
  //     title: "Event Type",
  //     items: [
  //       "Summits & Conferences",
  //       "Bootcamp Programmes",
  //       "Study Tours",
  //       "Awards Ceremonies",
  //     ],
  //   },
  // ];

  return (
    <div className="bg-light">

      {/* ===== TOP BAR ===== */}
      <div className="px-4 py-4 border-bottom">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <img src={logo} />
            <div className="mt-2 gap-2 d-flex align-items-center text-muted text-main date-text" >
              <CalendarDays size={16} /> {new Date().toDateString()}
            </div>
          </div>

          <div>
            <div className="social-icons d-flex gap-2">
  <a href="#" className="social-icon">
    <i className="bi bi-facebook"></i>
  </a>  
  <a href="#" className="social-icon">
    <i className="bi bi-linkedin"></i>
  </a>
  <a href="#" className="social-icon">
    <i className="bi bi-instagram"></i>
  </a>
  <a href="#" className="social-icon">
    <i className="bi bi-youtube"></i>
  </a>
  <a href="#" className="social-icon">
    <i className="bi bi-rss"></i>
  </a>
  <a href="#" className="social-icon">
    <i className="bi bi-reddit"></i>
  </a>
  
</div>
            <button className="btn d-lg-none" onClick={() => setMobileOpen(true)}>
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* ===== NAVBAR ===== */}
      <nav className="navbar navbar-expand-lg bg-light border-bottom d-none d-lg-block ">
        <div className="container position-relative">
          <ul className="navbar-nav gap-3">

            <li
              className="nav-item"
              onMouseEnter={() => setActiveMenu("home")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="nav-link dropdown-toggle">
                Home
              </button>

              <div className={`dropdown-menu p-4 ${activeMenu === "home" ? "show d-block" : ""}`}>
                <div className="row g-0">

                  {/* LEFT → UPCOMING */}
                  <div className="col pe-4">


                    {homeMenu[0].items.map((item, i) => (
                      <a className="mega-link" key={i}>
                        <div className="mega-link-dot"></div>
                        <span className="link-text">{item}</span>
                        <span className="link-icon">›</span>
                      </a>
                    ))}
                  </div>



                </div>
              </div>
            </li>

            {/* ===== AWARDS ===== */}
            <li
              className="nav-item"
              onMouseEnter={() => setActiveMenu("awards")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="nav-link dropdown-toggle">
                Awards Programmes
              </button>



              <div className={`dropdown-menu p-4 ${activeMenu === "awards" ? "show d-block" : ""}`} style={{ borderTop: "2px solid var(--themeColor)" }}>
                <div className="row g-0">

                  {/* Column 1 */}
                  <div className="col pe-4">
                    {awardsMenu[0].sections.map((section, idx) => (
                      <div className="mb-2" key={idx}>
                        <div className="mega-label">{section.title}</div>
                        {section.items.map((item, i) => (
                          <a className="mega-link" key={i}>
                            <div className="mega-link-dot"></div>
                            <span className="link-text">{item}</span>
                            <span className="link-icon">›</span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="mega-sep"></div>

                  {/* Column 2 */}
                  <div className="col px-4">
                    <div className="mega-label">{awardsMenu[1].title}</div>
                    {awardsMenu[1].items.map((item, i) => (
                      <a className="mega-link btm-border" key={i}>
                        <div className="mega-link-dot"></div>
                        <span className="link-text">{item}</span>
                        <span className="link-icon">›</span>
                      </a>
                    ))}
                  </div>

                  <div className="mega-sep"></div>

                  {/* Column 3 */}
                  <div className="col ps-4">
                    <div className="mega-label">{awardsMenu[2].title}</div>
                    <div className="region-grid ">
                      {awardsMenu[2].items.map((item, i) => (
                       <div className="mega-links">
                         <div key={i} className="region-item link-text ">
                          {item.name}
                        </div>
                       </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </li>

            {/* ===== EVENTS ===== */}
            {/* <li
              className="nav-item"
              onMouseEnter={() => setActiveMenu("events")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="nav-link dropdown-toggle">
                Events 2026
              </button>

              <div className={`dropdown-menu p-4 ${activeMenu === "events" ? "show d-block" : ""}`} style={{ minWidth: "750px", borderTop: "2px solid var(--themeColor)" }}>
                <div className="row g-0">

                  
                  <div className="col pe-4">
                    <div className="mega-label">{eventsMenu[0].title}</div>

                    {eventsMenu[0].items.map((event, i) => (
                      <div className="event-row d-flex align-items-center" key={i}>
                        <div className="d-flex align-items-center">
                          <a className="mega-link d-flex align-items-center">
                            <div className="event-date">{event.date}</div>
                            <div className="link-text">{event.title}</div>
                          </a>
                        </div>
                        <div className="event-tag ms-2">{event.type}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mega-sep"></div>

                 
                  <div className="col ps-4">
                    <div className="mega-label">{eventsMenu[1].title}</div>

                    {eventsMenu[1].items.map((item, i) => (
                      <div className="mega-link" key={i}>
                        <div className="link-text">{item}</div>
                        <span>›</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </li> */}

            {/* LINKS */}
            <li className="nav-item"><a className="nav-link">Publications</a></li>
            <li className="nav-item"><a className="nav-link">Integrity Statement</a></li>

          </ul>
        </div>
      </nav>

      {/* ===== MOBILE ===== */}
      {mobileOpen && (
        <div className="mobile-menu" onClick={closeMenu}>
          <div
            className={`mobile-content ${closing ? "closing" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeMenu}>✕</button>

            {/* HOME */}
            <div className="mobile-item" onClick={() => toggleMenu("home-menus")}>
              <span>🏠 Home</span>
              <span>{openMenu === "home-menus" ? "▲" : "▼"}</span>
            </div>

            {openMenu === "home-menus" && (
              <div className="mobile-submenu">
                {homeMenu[0].items.map((item, i) => (
                  <div key={i} className="sub-item">
                    <span className="arrw-icon pe-2">›</span>{item} 
                  </div>
                ))}
              </div>
            )}

            {/* AWARDS */}
            <div className="mobile-item" onClick={() => toggleMenu("awards")}>
              <span>Awards Programmes</span>
              <span>{openMenu === "awards" ? "▲" : "▼"}</span>
            </div>

            {openMenu === "awards" && (
  <div className="mobile-submenu">

    {/* SECTION 1 */}
    {awardsMenu[0].sections.map((sec, i) => (
      <div key={i}>
        <span className="mega-label">{sec.title}</span>
        {sec.items.map((item, j) => (
          <div key={j} className="sub-item">
            <span className="arrw-icon pe-2">›</span>{item}
          </div>
        ))}
      </div>
    ))}

    {/* SECTION 2 */}
    <div>
      <span className="mega-label">{awardsMenu[1].title}</span>
      {awardsMenu[1].items.map((item, i) => (
        <div key={i} className="sub-item">
          <span className="arrw-icon pe-2">›</span>{item}
        </div>
      ))}
    </div>

    {/* SECTION 3 */}
    <div>
      <span className="mega-label">{awardsMenu[2].title}</span>
      {awardsMenu[2].items.map((item, i) => (
        <div key={i} className="sub-item">
          {item.name}
        </div>
      ))}
    </div>

  </div>
)}

            {/* EVENTS */}
            {/* <div className="mobile-item" onClick={() => toggleMenu("events")}>
              <span>Events 2026</span>
              <span>{openMenu === "events" ? "▲" : "▼"}</span>
            </div>

            {openMenu === "events" && (
              <div className="mobile-submenu">
                {eventsMenu[0].items.map((e, i) => (
                  <div key={i} className="sub-item">
                    <span className="arrw-icon pe-2">›</span> {e.date} - {e.title}
                  </div>
                ))}
              </div>
            )} */}

            {/* OTHER LINKS */}
            {/* <div className="mobile-item">
        <span>PUBLICATIONS</span>
        <span>›</span>
      </div>

      <div className="mobile-item">
        <span>INTEGRITY STATEMENT</span>
        <span>›</span>
      </div> */}

          </div>
        </div>
      )}

    </div>
  );
};

export default Navbar;