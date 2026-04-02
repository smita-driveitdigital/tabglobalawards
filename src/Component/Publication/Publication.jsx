import React from 'react';
import "./Publication.css";
import { Link } from 'react-router-dom';
import publicationImg from '../../assets/images/publication-img.jpg';
export default function Publication() {
  return (
    <section className='publication-section'>
        <div className='container'>
            <div className='row g-4 align-items-center'>
                <div className="col-12 col-md-6 col-lg-6">
                    <h2 className='pub-title'>The Asian Banker<span className='d-inline-block w-100' style={{ color: "var(--themeColor)", fontStyle: "italic" }} >Publication 2024</span></h2>
                    <p className='pub-text'>The 23rd annual assessment of the best retail financial institutions, digital products and services, consumer experience, apps and programmes — evaluated independently across the world's key markets.</p>
                    <Link className='link-btn'>Download Publication</Link>
                </div>
                <div className="col-12 col-md-6 col-lg-6 text-center ">
                    <div className='publication-img position-relative'>
                        <img src={publicationImg} alt='publication-img' />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
