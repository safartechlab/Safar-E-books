import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaUsers,
  FaHeart,
  FaCrown,
  FaMobileAlt,
  FaShieldAlt,
  FaGlobe,
  FaCheck,
  FaStar,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import API from "../api/axios";
import "../styles/About.css";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80",
    alt: "Reading space",
    height: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=600&q=80",
    alt: "Library collection",
    height: "short",
  },
  {
    src: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80",
    alt: "Digital library",
    height: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    alt: "Book stack",
    height: "short",
  },
];
const formatCount = (n) => {
  if (n === null || n === undefined) return "—";
  if (n < 1000) return n.toLocaleString("en-IN");
  const k = Math.floor(n / 100) / 10;
  return `${Number.isInteger(k) ? k : k.toFixed(1)}K+`;
};

function About() {
  const navigate = useNavigate();
    const [stats, setStats] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchStats = async () => {
      try {
        const res = await API.get("/stats");
        if (isMounted) setStats(res.data?.stats || null);
      } catch (error) {
       
      }
    };
    fetchStats();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="about-page">
      {/* 1. HERO SECTION WITH RESTORED WAVE */}
      <section className="about-hero">
        <Container className="position-relative" style={{ zIndex: 2 }}>
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 640 }}>
            <h1 className="about-hero-title mb-1">About Us</h1>
            <p className="about-hero-subtitle mt-0 mb-4">
              SAFAR EBOOKS is a modern digital library built for people who prefer
              their wisdom with a side of wit. We connect curious minds with books
              across genres and languages—making reading simple, sharp, and
              infinitely better than doomscrolling at 1:20 AM.
</p>
          </div>

          <Row className="justify-content-center g-3 about-gallery-grid">
            {galleryImages.map((img) => (
              <Col xs={6} md={3} key={img.alt}>
                <div className={`gallery-card gallery-card-${img.height}`}>
                  <img src={img.src} alt={img.alt} />
                </div>
              </Col>
            ))}
          </Row>
        </Container>

        {/* RESTORED ORIGINAL WAVE */}
        <div className="about-hero-wave">
          <svg
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,60 C320,140 420,10 720,80 C1020,150 1120,20 1440,60 L1440,180 L0,180 Z"
              fill="var(--color-light-blush)"
            />
          </svg>
        </div>
      </section>

      {/* 2. VISION & VALUES PILLARS */}
      <section className="about-vision-section">
        <Container>
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="about-eyebrow">OUR CORE PHILOSOPHY</span>
            <h2 className="about-heading">Making Overthinking a Constructive Habit</h2>
            <p className="about-text-muted">
              We believe good stories shouldn’t require a dictionary, a posture
              brace, or a trust fund. We’re building a reading future that unites
              curious minds, skips the pretension, and keeps your brain awake past
              bedtime.
</p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <div className="vision-pill-card">
                <div className="vision-icon-bubble">
                  <FaUsers size={20} />
                </div>
                <h3 className="vision-card-title">Readers First</h3>
                <p className="vision-card-desc">
                  Responsive typography, dark and sepia modes for 2 AM existential crises, and bookmarks that actually remember where you fell asleep. Built strictly for visual comfort and zero squinting.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="vision-pill-card">
                <div className="vision-icon-bubble">
                  <FaGlobe size={20} />
                </div>
                <h3 className="vision-card-title">Borderless Access</h3>
                <p className="vision-card-desc">
                  Multi-lingual stories ranging from timeless classics to modern indie rebels—instantly readable on phones, tablets, or laptops. Basically, an entire library that fits in your pocket without ruining your posture.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="vision-pill-card">
                <div className="vision-icon-bubble">
                  <FaCrown size={20} />
                </div>
                <h3 className="vision-card-title">Fair Ecosystem</h3>
                <p className="vision-card-desc">
                  Transparent revenue sharing so authors get paid fairly instead of just in “exposure.” Because great writers deserve rent money, not just applause.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3. USP / WHAT WE DO GRID */}
      <section className="about-usp-section">
        <Container>
          <div className="mb-4">
            <span className="about-eyebrow">WHAT WE DELIVER</span>
            <h2 className="about-heading">Solutions that fuel literary culture</h2>
          </div>

          <Row className="g-4">
            <Col lg={8}>
              <Row className="g-3">
                <Col sm={6}>
                  <div className="usp-grid-card">
                    <FaBookOpen className="usp-icon" />
                    <h4>Digital eBooks & PDFs</h4>
                    <p>Crisp, clean typography, responsive zoom, and adjustable reading themes.</p>
                  </div>
                </Col>

                <Col sm={6}>
                  <div className="usp-grid-card">
                    <FaCrown className="usp-icon" />
                    <h4>VIP Memberships</h4>
                    <p>All-access passes to bestsellers, early releases, and bonus editions. Basically, a backstage pass for people who prefer quiet corners over loud concerts.</p>
                  </div>
                </Col>

                <Col sm={6}>
                  <div className="usp-grid-card">
                    <FaMobileAlt className="usp-icon" />
                    <h4>Cross-Device Sync</h4>
                    <p>Start on your laptop at work, continue on your phone in traffic, and finish on your tablet in bed. We track your page so your brain doesn’t have to.</p>
                  </div>
                </Col>

                <Col sm={6}>
                  <div className="usp-grid-card">
                    <FaShieldAlt className="usp-icon" />
                    <h4>Secure Book DRM</h4>
                    <p>Encrypted delivery and secure cloud reader preventing unauthorized redistribution.</p>
                  </div>
                </Col>
              </Row>
            </Col>

            {/* Right Highlight Card */}
            <Col lg={4}>
              <div className="usp-highlight-card">
                <span className="highlight-tag">OUR ADVANTAGE</span>
                <h3 className="highlight-heading">Why Readers Choose SAFAR EBOOKS</h3>
                <ul className="highlight-list">
                  <li><FaCheck size={12} className="check-icon" /> Zero-clutter UI (no pop-ups begging for your soul)</li>
                  <li><FaCheck size={12} className="check-icon" /> Smooth Razorpay checkout that works faster than buyer’s remorse</li>
                  <li><FaCheck size={12} className="check-icon" /> Direct Amazon Kindle & Flipkart links when you still miss the smell of paper</li>
                  <li><FaCheck size={12} className="check-icon" /> Honest community reviews—zero paid hype</li>
                  <li><FaCheck size={12} className="check-icon" /> Featherlight web reader that loads before your coffee cools down</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 4. SOCIAL PROOF / NUMBERS */}
      <section className="about-proof-section">
        <Container>
          <div className="text-center mb-4">
            <span className="about-eyebrow">PLATFORM REACH</span>
            <h2 className="about-heading">Small Numbers, Big Opinions</h2>
          </div>

          <div className="proof-metrics-strip">
            <div className="proof-item">
              <FaUsers className="proof-icon" />
              <div className="proof-content">
                <h3>{formatCount(stats?.readers)}</h3>
<p>Early Believers (and counting)</p>
              </div>
            </div>

            <div className="proof-item">
              <FaBookOpen className="proof-icon" />
              <div className="proof-content">
                <h3>{formatCount(stats?.books)}</h3>
<p>Books Worth Your Sleep</p>
              </div>
            </div>

            <div className="proof-item">
              <FaStar className="proof-icon" />
              <div className="proof-content">
                <h3>
  {stats?.averageRating != null ? `${stats.averageRating} / 5` : "—"}
</h3>
<p>{stats?.averageRating != null ? "Reader Reviews" : "Reviews (coming once they finish reading)"}</p>
              </div>
            </div>

            <div className="proof-item">
              <FaHeart className="proof-icon" />
              <div className="proof-content">
                <h3>
  {stats?.satisfaction != null ? `${stats.satisfaction}%` : "—"}
</h3>
<p>{stats?.satisfaction != null ? "Satisfaction" : "Satisfaction (so far, nobody asked for a refund)"}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. CLOSING CTA BANNER */}
      <section className="about-cta-section">
        <Container>
          <div className="about-cta-card">
            <span className="cta-eyebrow">START EXPLORING TODAY</span>
            <h2 className="cta-headline">Ready to discover your next favorite book?</h2>
            <p className="cta-sub">
              Join our early readers and find your next favorite book on SAFAR EBOOKS.
            </p>
            <Button
              className="btn-cta-action"
              onClick={() => navigate("/library")}
            >
              Browse Digital Library
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default About;