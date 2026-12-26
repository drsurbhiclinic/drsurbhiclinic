import React from 'react';
import { Link } from 'react-router-dom';
import MetaDecorator from './MetaDecorator';
import '../css/stories.css';

function Stories() {
  return (
    <main id="main">
      <MetaDecorator
        title="Patient Stories & Reviews | Dr. Surbhi Rustagi"
        description="Read real patient stories from Dr. Surbhi Rustagi's gynecology practice, including complex endometriosis and pelvic pain cases."
        path="/stories"
      />

      <section id="breadcrumbs" className="breadcrumbs">
        <div className="breadcrumb-hero">
          <div className="container">
            <h1>Patient Stories</h1>
            <p>
              Dr. Surbhi has worked on many complex cases in her career. Here are some of the most interesting cases and surgeries.
            </p>
          </div>
        </div>
        <div className="container">
          <ol>
            <li><a href="/home">Home</a></li>
            <li>Stories</li>
          </ol>
        </div>
      </section>

      <section id="patient-stories" className="blog">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <article className="entry patient-story-card">
                <Link
                  className="entry-img"
                  to="/stories/severe-endometriosis-avoiding-hysterectomy"
                >
                  <img src="/assets/img/cysts.jpg" alt="Severe endometriosis treatment case study" className="img-fluid" />
                </Link>
                <h2 className="entry-title">
                  <Link to="/stories/severe-endometriosis-avoiding-hysterectomy">
                    A Patient's Journey: Treating Severe Endometriosis While Preserving Her Uterus
                  </Link>
                </h2>
                <div className="entry-meta">
                  <span>Patient Story</span>
                  <span className="ms-3">Severe Endometriosis</span>
                </div>
                <div className="entry-content">
                  <p>
                    A 40-year-old mother was treated for severe endometriosis and an underlying pelvic infection while preserving her uterus.
                  </p>
                  <div className="read-more">
                    <Link to="/stories/severe-endometriosis-avoiding-hysterectomy">Read her story</Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Stories;
