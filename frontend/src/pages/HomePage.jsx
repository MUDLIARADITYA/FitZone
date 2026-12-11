import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getActiveMemberships } from '../services/membershipService.js';
import Icon from '../components/Icon.jsx';
import MembershipCard from '../components/MembershipCard.jsx';
import { FACILITIES, SAMPLE_PLANS, TESTIMONIALS, TRAINERS } from '../data/sampleData.js';

const WHY_ITEMS = [
  {
    icon: 'precision_manufacturing',
    title: 'Modern Gym Equipment',
    desc: 'Regularly serviced machines, calibrated plates, and ergonomic stations.',
  },
  {
    icon: 'verified',
    title: 'Experienced Trainers',
    desc: 'Certified coaches on the floor ready to guide form and progression.',
  },
  {
    icon: 'calendar_month',
    title: 'Flexible Memberships',
    desc: 'Monthly, half-yearly, and annual plans with zero hidden fees.',
  },
  {
    icon: 'groups',
    title: 'Supportive Environment',
    desc: 'A welcoming community where beginners and athletes train side by side.',
  },
  {
    icon: 'spa',
    title: 'Professional Training Facilities',
    desc: 'Dedicated strength, cardio, functional turf, and recovery zones with private showers and lockers.',
    wide: true,
  },
];

function HomePage() {
  const [contactSent, setContactSent] = useState(false);
  const [plans, setPlans] = useState(SAMPLE_PLANS);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    getActiveMemberships()
      .then((data) => {
        if (active && Array.isArray(data.memberships) && data.memberships.length > 0) {
          setPlans(data.memberships);
        }
      })
      .catch(() => {
        // Keep preview cards if API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    e.target.reset();
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section id="home" className="section-cream">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              <span>Transform Your Body. Transform Your Life.</span>
            </div>

            <h1 className="display-lg">BUILD YOUR STRONGEST SELF.</h1>

            <p className="body-lg">
              Discover your strength, improve your fitness and transform your lifestyle with FitZone.
            </p>

            <div className="hero-cta-row">
              <Link to="/register" className="btn btn-primary">
                <span>Join FitZone</span>
                <Icon name="arrow_forward" size={20} />
              </Link>
              <Link to="/memberships" className="btn btn-secondary">
                Explore Memberships
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="title-lg tabular-nums">12,000+</span>
                <span className="body-sm">Sq. Ft. Floor</span>
              </div>
              <div className="hero-stat-item">
                <span className="title-lg tabular-nums">18+</span>
                <span className="body-sm">Certified Coaches</span>
              </div>
              <div className="hero-stat-item">
                <span className="title-lg tabular-nums">5 AM – 11 PM</span>
                <span className="body-sm">Daily Access</span>
              </div>
            </div>
          </div>

          <div className="media-frame">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrAGnoa1fPHiRAgkW3VNiaSFBjsdm36cLnfixp9_tX_RZO4HtEQlqe0NOhNo3xgfi27GsiyP7ZWP1KMoAUjH0AQqH9tLbyAuD1A3GhTGhB3Asa_UmIFnNIYZShYpHu2TvhHuTu8D-7dwm8mestEPptS0hD3hu1B61UQKUx_1TkD0t4dZV1xKVnUsxcsZJwSgnHbTIcpxv2WJwY6sscQC-X_b4a7CMh5fEjqlRX5yuIgtXTI"
              alt="Sunlit FitZone strength studio with Olympic lifting racks and natural oak accents"
              className="hero-img"
            />
          </div>
        </div>
      </section>

      {/* 2. About FitZone */}
      <section id="about" className="section-beige">
        <div className="container about-grid">
          <div className="media-frame">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrBDvT3LZaZECwdE24yjE4-01Sf-cnptRfObdt-7xZYmUY5MyxgD1CWIpaOR0RN1XnMNfPSJQFkacm4MGi30lvILJFS9Oxo48TcXGm4428jsCsDAeAOtgHp47R-BJEbEzSyPdgPSB5woLbbLg1K0-J2t3zfIc8Ylj4AlUIGdlgE-72Z2B-aqWwG59C5mBSY4tKXw0g3eAk7qGu49Iao6UaHWGOmsUo6W8InWASqKyYXHlSZc"
              alt="FitZone members warming up in a bright, warm-toned training studio"
              className="about-img"
            />
          </div>

          <div>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">About FitZone</span>
              <h2 className="headline-lg">
                A sunlit space engineered for lasting strength and everyday consistency.
              </h2>
              <p className="body-md">
                FitZone was built to replace intimidating, overcrowded gyms with a warm, welcoming training club. Whether you are picking up a barbell for the first time or preparing for your next endurance milestone, our floor, coaching, and membership experience are designed around sustainable progress.
              </p>
            </div>

            <div className="about-pillars">
              <article className="card pillar-card">
                <div className="pillar-head">
                  <Icon name="flag" size={20} />
                  <h3 className="title-md">Our Mission &amp; Vision</h3>
                </div>
                <p className="body-sm">
                  Make structured strength training, guided assessments, and transparent memberships accessible in an energizing, clutter-free environment.
                </p>
              </article>

              <article className="card pillar-card">
                <div className="pillar-head">
                  <Icon name="favorite" size={20} />
                  <h3 className="title-md">Fitness Philosophy</h3>
                </div>
                <p className="body-sm">
                  Real results come from progressive movement, attentive coaching, and recovery — never quick fixes or extreme routines.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Gym Facilities */}
      <section id="facilities" className="section-cream">
        <div className="container">
          <div className="section-header-split">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Gym Facilities</span>
              <h2 className="headline-lg">Six dedicated zones built for every training style.</h2>
            </div>
            <p className="body-md" style={{ maxWidth: '420px' }}>
              Every zone is thoughtfully spaced with natural light, clean ventilation, and well-maintained equipment.
            </p>
          </div>

          <div className="grid-3 grid-3-sm2">
            {FACILITIES.map((item) => (
              <article key={item.title} className="card media-card">
                <img src={item.image} alt={item.alt} className="media-card-img-43" />
                <div className="media-card-body">
                  <h3 className="title-lg">{item.title}</h3>
                  <p className="body-md">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trainers Section */}
      <section id="trainers" className="section-beige">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Meet Our Coaches</span>
            <h2 className="headline-lg">Experienced trainers invested in your progress.</h2>
          </div>

          <div className="grid-3 grid-3-md3">
            {TRAINERS.map((trainer) => (
              <article key={trainer.name} className="card media-card">
                <img src={trainer.image} alt={trainer.alt} className="media-card-img-square" />
                <div className="media-card-body">
                  <div className="trainer-header">
                    <h3 className="title-lg">{trainer.name}</h3>
                    <span className="badge badge-tint">{trainer.experience}</span>
                  </div>
                  <p className="form-label">{trainer.specialty}</p>
                  <p className="body-md">{trainer.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose FitZone */}
      <section className="section-cream">
        <div className="container why-grid">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Why Choose FitZone</span>
            <h2 className="headline-lg">Designed around clarity, comfort, and measurable results.</h2>
            <p className="body-md">
              From transparent membership pricing to spotless locker rooms and attentive floor coaches, every detail helps you stay consistent.
            </p>
          </div>

          <div className="why-cards">
            {WHY_ITEMS.map((item) => (
              <div key={item.title} className={`card why-card ${item.wide ? 'why-card-wide' : ''}`}>
                <span className="icon-box">
                  <Icon name={item.icon} size={20} />
                </span>
                <div>
                  <h3 className="title-md">{item.title}</h3>
                  <p className="body-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Membership Preview */}
      <section id="membership" className="section-beige">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">Membership Plans</span>
            <h2 className="headline-lg">Simple plans built for your rhythm.</h2>
            <p className="body-md">
              Start with a flexible month or commit to 6 or 12 months with included assessments and tracking.
            </p>
          </div>

          <div className="grid-3">
            {plans.map((plan) => (
              <MembershipCard key={plan._id || plan.id} plan={plan} useHomeCopy />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="section-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Member Stories</span>
            <h2 className="headline-lg">Trusted by members building real momentum.</h2>
          </div>

          <div className="grid-3 grid-3-md3">
            {TESTIMONIALS.map((t) => (
              <article key={t.name} className="card testimonial-card">
                <p className="body-md">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                  <div>
                    <div className="title-md">{t.name}</div>
                    <div className="body-sm">{t.plan}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Section */}
      <section id="contact" className="section-beige">
        <div className="container contact-grid">
          <div className="card contact-form-card">
            <div>
              <span className="eyebrow">Get In Touch</span>
              <h2 className="headline-md">Book a club tour or ask a question</h2>
              <p className="body-md">Our front-desk team responds within one business day.</p>
            </div>

            <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-row-2">
                <label className="form-field">
                  <span className="form-label">Full Name</span>
                  <input type="text" required placeholder="Your full name" className="input-control" />
                </label>
                <label className="form-field">
                  <span className="form-label">Email Address</span>
                  <input type="email" required placeholder="you@example.com" className="input-control" />
                </label>
              </div>

              <label className="form-field">
                <span className="form-label">Message</span>
                <textarea
                  rows="4"
                  required
                  placeholder="Tell us about your fitness goals or preferred tour time..."
                  className="input-control"
                />
              </label>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
                {contactSent && (
                  <span className="badge badge-success">
                    Message received! We&apos;ll reach out shortly.
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="contact-sidebar">
            <div className="card contact-info-card">
              <h3 className="title-lg">Visit FitZone Club</h3>
              <div className="contact-info-row">
                <Icon name="location_on" size={20} />
                <div>
                  <div className="form-label">Address</div>
                  <div className="body-sm">42 Indiranagar 100 Feet Road, Bengaluru, KA 560038</div>
                </div>
              </div>
              <div className="contact-info-row">
                <Icon name="call" size={20} />
                <div>
                  <div className="form-label">Phone</div>
                  <div className="body-sm tabular-nums">+91 80 4123 9876</div>
                </div>
              </div>
              <div className="contact-info-row">
                <Icon name="mail" size={20} />
                <div>
                  <div className="form-label">Email</div>
                  <div className="body-sm">hello@fitzoneclub.in</div>
                </div>
              </div>
            </div>

            <div className="card map-placeholder">
              <span className="map-icon-circle">
                <Icon name="map" size={24} />
              </span>
              <div className="title-md">Indiranagar Flagship Studio</div>
              <div className="body-sm">Interactive map view &amp; directions placeholder</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
