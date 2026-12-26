import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useParams } from 'react-router-dom';
import MetaDecorator from './MetaDecorator';
import '../css/storyDetail.css';

const storySlug = 'severe-endometriosis-avoiding-hysterectomy';
const storyDescription = "See how Dr. Surbhi helped a 40-year-old patient overcome severe endometriosis and a hidden pelvic infection without removing her uterus.";

function StoryDetail() {
  const { slug } = useParams();

  if (slug !== storySlug) {
    return <Navigate to="/stories" replace />;
  }

  return (
    <main id="main">
      <MetaDecorator
        title="Severe Endometriosis Case Study: Avoiding Hysterectomy & Ending Pain | Dr. Surbhi"
        description={storyDescription}
        path={`/stories/${storySlug}`}
        image="assets/img/cysts.jpg"
      />
      <Helmet>
        <meta
          name="keywords"
          content="severe endometriosis pain relief, bilateral chocolate cysts treatment, avoiding hysterectomy, chronic pelvic pain specialist"
        />
      </Helmet>

      <section id="breadcrumbs" className="breadcrumbs">
        <div className="breadcrumb-hero">
          <div className="container">
            <p className="breadcrumb-eyebrow">Patient Story</p>
            <p>Real experiences. Thoughtful care. Lasting recovery.</p>
          </div>
        </div>
        <div className="container">
          <ol>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/stories">Stories</Link></li>
            <li>Severe Endometriosis</li>
          </ol>
        </div>
      </section>

      <section className="blog">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <article className="entry patient-story-detail">
                <div className="entry-img">
                  <img
                    src="/assets/img/cysts.jpg"
                    alt="Bilateral endometriotic cyst treatment by Dr. Surbhi"
                    className="img-fluid"
                  />
                </div>
                <p className="entry-img-caption">
                  <i className="bi bi-info-circle me-1"></i>
                  Bilateral chocolate cysts like these were the first clue to a much bigger problem.
                </p>

                <span className="story-eyebrow">
                  <i className="bi bi-heart-pulse"></i> Real Patient Story
                </span>
                <h1 className="entry-title">
                  A Patient's Journey: Treating Severe Endometriosis While Preserving Her Uterus
                </h1>
                <div className="entry-meta">
                  <span><i className="bi bi-bookmark-heart"></i> Severe Endometriosis</span>
                  <span><i className="bi bi-clipboard2-pulse"></i> Patient Case Study</span>
                  <span><i className="bi bi-clock"></i> 4 min read</span>
                </div>
                <div className="entry-content">
                  <p className="lede">
                    Many women are told severe period pain is just "normal." This is the story of a 40-year-old mother who sought a second opinion — and of the careful surgical decision that helped her find lasting relief while keeping her uterus.
                  </p>

                  <div className="quick-facts">
                    <div className="fact">
                      <span className="fact-label">Patient</span>
                      <span className="fact-value">Age 40, mother of two</span>
                    </div>
                    <div className="fact">
                      <span className="fact-label">Diagnosis</span>
                      <span className="fact-value">Bilateral chocolate cysts</span>
                    </div>
                    <div className="fact">
                      <span className="fact-label">Hidden Cause</span>
                      <span className="fact-value">Undetected pelvic infection</span>
                    </div>
                    <div className="fact">
                      <span className="fact-label">Outcome</span>
                      <span className="fact-value">Pain-free, uterus preserved</span>
                    </div>
                  </div>

                  <h2><i className="bi bi-exclamation-circle"></i> A Pain That Wouldn't Go Away</h2>
                  <p>
                    A 40-year-old mother of two visited Dr. Surbhi with constant lower belly pain. Her periods were very painful, and even on ordinary days she felt a persistent heaviness and relied on painkillers every few days to get through the month.
                  </p>
                  <p>
                    An ultrasound revealed bilateral endometriotic cysts — "chocolate cysts" filled with old blood. Beyond the pain, endometriosis can create scar tissue that binds pelvic organs together.
                  </p>
                  <p>
                    Dr. Surbhi first tried to avoid surgery altogether, starting her on targeted medication for three months. Her CA-125 levels — a marker used to track endometriosis — had been borderline high at 46–47. The plan worked: levels dropped into a healthy 25–30 range, and she felt relief for a while.
                  </p>
                  <p>
                    Once the three months ended, however, the pain returned and medication was no longer enough to manage it. With her family already complete and the pain significantly affecting her daily life, Dr. Surbhi and the patient discussed surgery — a hysterectomy along with removal of both cysts — as an option for lasting relief.
                  </p>

                  <h2><i className="bi bi-exclamation-triangle"></i> An Unexpected Finding During Surgery</h2>
                  <p>
                    Once surgery began, Dr. Surbhi found that scar tissue had fused the uterus to the bladder, intestines, and abdominal wall, which meant removing it carried a higher risk to those organs.
                  </p>
                  <p>
                    The surgical team paused to carefully weigh the safest way to proceed for the patient.
                  </p>

                  <h2><i className="bi bi-lightbulb"></i> Reassessing the Safest Approach</h2>
                  <p>
                    After weighing the risks, Dr. Surbhi chose a different surgical approach from the front of the pelvis, working carefully to protect the bladder and intestines.
                  </p>
                  <p>
                    A small, targeted incision revealed a pocket of infection that had not shown up on any earlier scan, and which was likely contributing to the patient's ongoing pain. Dr. Surbhi drained and cleaned the area thoroughly, without affecting the surrounding organs.
                  </p>

                  <h2><i className="bi bi-check-circle"></i> The Outcome</h2>
                  <p>
                    Recovery went smoothly, and the patient's pain eased soon after surgery. After a short, three-month course of follow-up medication, scans showed the cysts had resolved.
                  </p>
                  <p>
                    Nearly a year later, she remains pain-free with no recurring cysts, and her uterus was preserved.
                  </p>

                  <blockquote className="story-cta">
                    <p>Struggling with severe period pain or endometriosis? You don't have to just "live with it."</p>
                  </blockquote>
                  <p className="text-center mt-3">
                    <Link className="btn btn-success mt-2" to="/appointment">Book a Consultation</Link>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default StoryDetail;
