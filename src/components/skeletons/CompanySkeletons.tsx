import { Link } from 'react-router-dom'

// COMPANY PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Build institutional trust, detail our origin story, leadership, and culture.

export function CompanyHero() {
  return (
    <section id="company-hero" aria-labelledby="company-hero-title">
      <header>
        <h1 id="company-hero-title">Engineering the Future of SMB Automation</h1>
        <p>We are a founder-led, hands-on engineering company building fault-tolerant event-driven automation infrastructure from our technical hub in Thiruvarur, Tamil Nadu.</p>
      </header>
      <div>
        <Link to="/book-demo">Speak with Our Founders →</Link>
        <Link to="#journey">Explore Our Origin Journey →</Link>
      </div>
    </section>
  )
}

export function CompanyMission() {
  return (
    <section id="mission" aria-labelledby="mission-title">
      <header>
        <div>Our Mission</div>
        <h2 id="mission-title">Democratizing Enterprise Automation for SMBs</h2>
        <p>To equip growing businesses in Tier-2 and Tier-3 ecosystems with world-class, event-driven AI and messaging infrastructure without requiring them to hire massive internal IT teams or pay exorbitant SaaS aggregator commissions.</p>
      </header>
      <div>[Illustration Placeholder: Empowering Growing SMBs with Enterprise Tech]</div>
    </section>
  )
}

export function CompanyVision() {
  return (
    <section id="vision" aria-labelledby="vision-title">
      <header>
        <div>Our Vision</div>
        <h2 id="vision-title">The Default Operating System for Indian Commerce</h2>
        <p>To become the foundational conversational commerce and SLA workflow engine powering 1,000,000+ businesses across emerging markets by 2030.</p>
      </header>
      <div>[Illustration Placeholder: Connected Global SMB Commerce Network]</div>
    </section>
  )
}

export function CompanyJourney() {
  return (
    <section id="journey" aria-labelledby="journey-title">
      <header>
        <div>Origin Story: Thiruvarur to the World</div>
        <h2 id="journey-title">Why Building Outside Silicon Valley is Our Superpower</h2>
        <p>We chose to build iEYAL Solutions in Thiruvarur (10°46'N, 79°38'E) because we believe world-class engineering talent exists everywhere. By operating from a Tier-3 ecosystem, we stay grounded in the real, everyday operational challenges faced by Indian SMBs.</p>
      </header>
      
      {/* Timeline Milestones */}
      <ol>
        <li><strong>2023 — The Inception:</strong> Founded by 5 engineers frustrated by fragmented SMB software and high aggregator fees.</li>
        <li><strong>2024 — Meta Business Partner Sanction:</strong> Achieved official Tier-1 direct API integration status with Meta.</li>
        <li><strong>2025 — TANSEED 5.0 Grant & DPIIT Recognition:</strong> Awarded ₹10L state innovation grant by StartupTN and recognized by Government of India.</li>
        <li><strong>2026 — 200+ Enterprise Deployments:</strong> Surpassed 30,00,000+ automated customer interactions with 99.99% SLA uptime.</li>
      </ol>

      <div>[Graphic Placeholder: Thiruvarur Technical Hub Map & Growth Timeline]</div>
    </section>
  )
}

export function CompanyLeadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-title">
      <header>
        <div>Founder-Led Engineering</div>
        <h2 id="leadership-title">Meet the Core Hands-On Builders</h2>
        <p>We have no professional CEOs or disconnected managers. Every leader at iEYAL Solutions writes code, architects databases, and speaks directly with customers every single day.</p>
      </header>
      
      {/* Leadership Roster */}
      <div>
        <article>
          <h3>Mohamed Rafiyudeen</h3>
          <p>Founder & Chief Executive Officer</p>
          <p>"We don't build software for demos. We engineer fault-tolerant automation systems that SMBs can rely on every single second."</p>
        </article>
        <article>
          <h3>Core Engineering Founders</h3>
          <p>5 Hands-on Technical Co-Founders across Backend Architecture, AI/NLP, DevOps, and Product Design.</p>
        </article>
      </div>

      <div>[Graphic Placeholder: Founder & Engineering Leadership Profiles]</div>
    </section>
  )
}

export function CompanyCulture() {
  return (
    <section id="culture" aria-labelledby="culture-title">
      <header>
        <div>Our Engineering Culture</div>
        <h2 id="culture-title">We Don't Pitch Culture. We Practice It.</h2>
        <p>How our internal operating principles drive technical excellence and zero marketing fluff.</p>
      </header>
      
      {/* Culture Values */}
      <ul>
        <li><strong>Zero Fluff, 100% Clarity:</strong> We communicate in precise engineering terms and documented metrics.</li>
        <li><strong>Customer SLA Ownership:</strong> When a client's system alerts, our engineers take personal responsibility until resolution.</li>
        <li><strong>Continuous Technical Curiosity:</strong> We experiment relentlessly with edge AI and high-concurrency event loops.</li>
        <li><strong>Ecosystem Mentorship:</strong> We actively train and hire local engineering talent from Tier-2 and Tier-3 colleges.</li>
      </ul>

      <div>[Illustration Placeholder: Team Collaboration & Thiruvarur Engineering Hub Life]</div>
    </section>
  )
}

export function CompanyRecognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title">
      <header>
        <div>Documented Validation</div>
        <h2 id="recognition-title">Institutional Recognition & Awards</h2>
        <p>Our technical architecture and business model have been audited and recognized by leading Government innovation bodies.</p>
      </header>
      
      {/* Recognition Gallery */}
      <div>
        <article>
          <h3>₹10,00,000 TANSEED 5.0 Grant Winner</h3>
          <p>Awarded by StartupTN (Government of Tamil Nadu) under rigorous technical and commercial evaluation.</p>
        </article>
        <article>
          <h3>DPIIT Recognized Startup</h3>
          <p>Sanctioned by the Department for Promotion of Industry and Internal Trade, Government of India.</p>
        </article>
        <article>
          <h3>Meta Sanctioned Business Partner</h3>
          <p>Official API technology provider verified for enterprise WhatsApp business messaging.</p>
        </article>
      </div>

      <div>[Graphic Placeholder: Official Trophy Seals, StartupTN Certificate & DPIIT Badge]</div>
    </section>
  )
}

export function CompanyCareers() {
  return (
    <section id="careers" aria-labelledby="careers-title">
      <header>
        <div>Join Our Engineering Hub</div>
        <h2 id="careers-title">Build High-Scale Architecture With Us</h2>
        <p>We are expanding our 22+ member full-time engineering team. If you care deeply about clean code, high-throughput systems, and real-world impact, explore our open roles.</p>
      </header>
      
      {/* Open Roles Preview */}
      <ul>
        <li><strong>Senior Backend Architect (Node.js / Go):</strong> Thiruvarur / Hybrid — Event-driven messaging queues.</li>
        <li><strong>AI / NLP Engineer (Python / PyTorch):</strong> Thiruvarur / Hybrid — Multilingual conversational models.</li>
        <li><strong>Full-Stack Product Engineer (React / TypeScript):</strong> Thiruvarur / Hybrid — High-density SaaS dashboards.</li>
      </ul>

      <div>
        <Link to="/contact">Submit Open Application →</Link>
      </div>
    </section>
  )
}

export function CompanyCTA() {
  return (
    <section id="company-cta" aria-labelledby="company-cta-title">
      <header>
        <h2 id="company-cta-title">Want to Partner with Our Founders?</h2>
        <p>Whether you are an enterprise seeking custom architectural deployment or an engineer looking to join our mission, get in direct touch with our team.</p>
      </header>
      <div>
        <Link to="/book-demo">Schedule Founder Consultation →</Link>
        <Link to="/products">Explore Our Product Suite →</Link>
      </div>
    </section>
  )
}
