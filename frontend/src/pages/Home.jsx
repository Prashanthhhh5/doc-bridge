import { Link } from 'react-router-dom';
import {
  ArrowRight, UploadCloud, BookOpen, Users,
  Zap, Search, Shield, Star, ChevronRight
} from 'lucide-react';

const STATS = [
  { value: '10K+', label: 'Study Materials' },
  { value: '5K+', label: 'Active Students' },
  { value: '200+', label: 'Subjects Covered' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const FEATURES = [
  {
    img: '/feature_upload.png',
    icon: <UploadCloud size={28} />,
    title: 'Easy Uploads',
    desc: 'Share your notes, PDFs, and study guides in seconds. Supports all major file formats with drag-and-drop simplicity.',
    color: 'purple',
  },
  {
    img: '/feature_discover.png',
    icon: <Search size={28} />,
    title: 'Smart Discovery',
    desc: 'Find exactly what you need with powerful search and filters. Browse by subject, type, or popularity.',
    color: 'pink',
  },
  {
    img: '/feature_community.png',
    icon: <Users size={28} />,
    title: 'Vibrant Community',
    desc: 'Join thousands of students sharing knowledge. Collaborate, comment, and grow together.',
    color: 'cyan',
  },
];

const STEPS = [
  {
    step: '01',
    icon: <BookOpen size={24} />,
    title: 'Create Your Account',
    desc: 'Sign in with just your name — no passwords, no friction. Get started in under 5 seconds.',
  },
  {
    step: '02',
    icon: <UploadCloud size={24} />,
    title: 'Upload Your Materials',
    desc: 'Upload lecture notes, past papers, or study guides. Tag them by subject for easy discovery.',
  },
  {
    step: '03',
    icon: <Search size={24} />,
    title: 'Discover & Download',
    desc: 'Browse the community library. Download what you need and star your favourites.',
  },
  {
    step: '04',
    icon: <Zap size={24} />,
    title: 'Ace Your Studies',
    desc: 'Study smarter with crowdsourced knowledge. Collaborate and help each other succeed.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Engineering Student',
    text: 'DocBridge completely changed how I study. I found notes for every single exam topic within minutes!',
    stars: 5,
  },
  {
    name: 'Arjun Mehta',
    role: 'MBA Candidate',
    text: 'The upload and share flow is incredibly smooth. I love that I can give back to the community.',
    stars: 5,
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Medical Student',
    text: 'Finding well-organized medical study materials used to be a nightmare. Not anymore!',
    stars: 5,
  },
];

export default function Home() {
  return (
    <div className="home-page page-transition">

      {/* ── HERO ── */}
      <section className="home-hero">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />

        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={14} />
            <span>The #1 Student Knowledge Platform</span>
          </div>

          <h1 className="hero-headline">
            Share Knowledge,<br />
            <span className="gradient-text">Elevate Learning</span>
          </h1>

          <p className="hero-sub">
            DocBridge connects students worldwide. Upload your study materials,
            discover resources shared by peers, and build the academic community
            you always wished existed.
          </p>

          <div className="hero-cta-row">
            <Link to="/materials" className="btn btn-primary btn-lg" id="hero-explore-btn">
              Explore Materials <ArrowRight size={20} />
            </Link>
            <Link to="/upload" className="btn btn-outline btn-lg" id="hero-upload-btn">
              <UploadCloud size={20} /> Share Your Notes
            </Link>
          </div>

          <div className="hero-trust">
            <Shield size={14} />
            <span>Free forever &nbsp;·&nbsp; No sign-up required &nbsp;·&nbsp; 100% student-built</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrapper">
            <img
              src="/hero_collaboration.png"
              alt="Students collaborating on DocBridge"
              className="hero-img"
              loading="eager"
            />
            <div className="hero-img-overlay" />
          </div>

          {/* floating cards */}
          <div className="float-card float-card-1">
            <UploadCloud size={16} color="#a5b4fc" />
            <span>New upload: <strong>Thermodynamics.pdf</strong></span>
          </div>
          <div className="float-card float-card-2">
            <Star size={16} color="#f9a8d4" fill="#f9a8d4" />
            <span><strong>240</strong> downloads today</span>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-section">
        <div className="stats-grid">
          {STATS.map(({ value, label }) => (
            <div className="stat-item glass-panel" key={label}>
              <span className="stat-value gradient-text">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-tag">Why DocBridge?</span>
          <h2>Everything you need to <span className="gradient-text">study smarter</span></h2>
          <p>A platform built by students, for students — with every feature designed around your academic success.</p>
        </div>

        <div className="features-grid">
          {FEATURES.map(({ img, icon, title, desc, color }) => (
            <div className={`feature-card glass-panel feature-${color}`} key={title}>
              <div className="feature-img-wrap">
                <img src={img} alt={title} className="feature-img" loading="lazy" />
                <div className="feature-img-fade" />
              </div>
              <div className="feature-icon-badge">{icon}</div>
              <h3 className="feature-title">{title}</h3>
              <p className="feature-desc">{desc}</p>
              <Link to="/materials" className="feature-link">
                Learn more <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="section-header">
          <span className="section-tag">Simple & Fast</span>
          <h2>Get started in <span className="gradient-text">4 easy steps</span></h2>
        </div>

        <div className="steps-grid">
          {STEPS.map(({ step, icon, title, desc }, i) => (
            <div className="step-card glass-panel" key={step}>
              <div className="step-number">{step}</div>
              <div className="step-icon">{icon}</div>
              <h3 className="step-title">{title}</h3>
              <p className="step-desc">{desc}</p>
              {i < STEPS.length - 1 && <div className="step-connector" />}
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-tag">Student Stories</span>
          <h2>Loved by students <span className="gradient-text">worldwide</span></h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map(({ name, role, text, stars }) => (
            <div className="testimonial-card glass-panel" key={name}>
              <div className="testimonial-stars">
                {Array.from({ length: stars }).map((_, i) => (
                  <Star key={i} size={16} fill="#f9a8d4" color="#f9a8d4" />
                ))}
              </div>
              <p className="testimonial-text">"{text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {name.charAt(0)}
                </div>
                <div>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="cta-section glass-panel">
        <div className="cta-glow" />
        <BookOpen size={48} className="cta-icon" />
        <h2>Ready to join <span className="gradient-text">DocBridge</span>?</h2>
        <p>Start exploring thousands of study materials or share your own notes with the community today.</p>
        <div className="cta-buttons">
          <Link to="/materials" className="btn btn-primary btn-lg" id="cta-explore-btn">
            Browse Materials <ArrowRight size={20} />
          </Link>
          <Link to="/upload" className="btn btn-outline btn-lg" id="cta-upload-btn">
            <UploadCloud size={20} /> Upload Now
          </Link>
        </div>
      </section>

    </div>
  );
}
