import { Link } from 'react-router-dom'

// HOME PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Executive Summary previewing major areas and routing users deeper into dedicated pages.

export function WhyIeyalPreview() {
  return (
    <section id="why-ieyal-preview" aria-labelledby="why-ieyal-title">
      <header>
        <h2 id="why-ieyal-title">Why iEYAL Exists</h2>
        <p>We build enterprise event-driven AI and automation architecture specifically engineered for growing SMBs from Tier-2 and Tier-3 ecosystems.</p>
      </header>
      
      {/* Subsection: Value Proposition Pillars */}
      <div>
        <article>
          <h3>Zero Marketing Fluff</h3>
          <p>We deliver documented engineering outcomes, not generic brochureware.</p>
        </article>
        <article>
          <h3>Founder-Led Engineering</h3>
          <p>Hands-on architectural implementation directly from our core engineering team.</p>
        </article>
        <article>
          <h3>Thiruvarur Origin, Global Standards</h3>
          <p>Built from our Thiruvarur technical hub with world-class cloud infrastructure.</p>
        </article>
      </div>

      {/* Navigation Destination */}
      <footer>
        <Link to="/company">Explore Company & Origin Story →</Link>
      </footer>
    </section>
  )
}

export function EcosystemPreview() {
  return (
    <section id="ecosystem-preview" aria-labelledby="ecosystem-title">
      <header>
        <h2 id="ecosystem-title">The Connected Messaging Ecosystem</h2>
        <p>Four specialized products working as a unified event-driven engine on top of WhatsApp Business API.</p>
      </header>

      {/* Subsection: Ecosystem Architecture Diagram Placeholder */}
      <div role="region" aria-label="Ecosystem Architecture Preview">
        <p>[Illustration Placeholder: Unified Messaging API Hub connecting Chat, Commerce, Loyalty, and Fulfillment]</p>
      </div>

      {/* Navigation Destination */}
      <footer>
        <Link to="/products">View Complete Product Ecosystem →</Link>
      </footer>
    </section>
  )
}

export function ProductsPreview() {
  return (
    <section id="products-preview" aria-labelledby="products-title">
      <header>
        <h2 id="products-title">Four Specialized Products. One Connected Engine.</h2>
        <p>Every tool you need to turn customer conversations into automated revenue and flawless fulfillment.</p>
      </header>

      {/* Subsection: Products Grid Preview */}
      <div>
        <article>
          <h3>Ownchat (Live)</h3>
          <p>WhatsApp CRM, Shared Team Inbox, and Automated Campaign Broadcasts.</p>
          <div>[Graphic Placeholder: Ownchat Live Inbox UI]</div>
          <Link to="/products#ownchat">Explore Ownchat →</Link>
        </article>

        <article>
          <h3>Owncart (Beta)</h3>
          <p>Native WhatsApp In-Chat Commerce Storefront and Checkout Drawer.</p>
          <div>[Graphic Placeholder: WhatsApp Checkout Catalog]</div>
          <Link to="/products#owncart">Explore Owncart →</Link>
        </article>

        <article>
          <h3>OwnRewards (Beta)</h3>
          <p>Automated Cashback, Referrals, and Smart Loyalty Journeys on WhatsApp.</p>
          <div>[Graphic Placeholder: Automated Loyalty Points Notification]</div>
          <Link to="/products#ownrewards">Explore OwnRewards →</Link>
        </article>

        <article>
          <h3>OwnTask (Beta)</h3>
          <p>SLA Kanban Board, Task Dispatch, and Automated Order Fulfillment.</p>
          <div>[Graphic Placeholder: SLA Dispatch Kanban Board]</div>
          <Link to="/products#owntask">Explore OwnTask →</Link>
        </article>
      </div>

      {/* Navigation Destination */}
      <footer>
        <Link to="/products">Compare All Products & Features →</Link>
      </footer>
    </section>
  )
}

export function SolutionsPreview() {
  return (
    <section id="solutions-preview" aria-labelledby="solutions-title">
      <header>
        <h2 id="solutions-title">Tailored Industry Solutions</h2>
        <p>Purpose-built workflows and automated SLAs for high-volume customer verticals.</p>
      </header>

      {/* Subsection: Vertical Solutions Preview */}
      <div>
        <article>
          <h3>Restaurants & Food Services</h3>
          <p>Automate table reservations, QR ordering, loyalty rewards, and instant billing.</p>
          <Link to="/solutions#restaurants">Explore Restaurant Solutions →</Link>
        </article>

        <article>
          <h3>Retail & D2C Brands</h3>
          <p>Run targeted WhatsApp campaigns, recover abandoned carts, and drive repeat purchases.</p>
          <Link to="/solutions#retail">Explore Retail Solutions →</Link>
        </article>

        <article>
          <h3>Local Delivery & Hyperlocal Fulfillment</h3>
          <p>Automate dispatch routing, live rider tracking, and 12-minute SLA updates.</p>
          <Link to="/solutions#delivery">Explore Delivery Solutions →</Link>
        </article>
      </div>

      {/* Navigation Destination */}
      <footer>
        <Link to="/solutions">Explore All Industry Verticals & Use Cases →</Link>
      </footer>
    </section>
  )
}

export function TechnologyPreview() {
  return (
    <section id="technology-preview" aria-labelledby="technology-title">
      <header>
        <h2 id="technology-title">Enterprise Technical Foundation</h2>
        <p>Built on Meta Business Partner sanctioned API infrastructure with zero-tolerance security and 99.99% uptime SLAs.</p>
      </header>

      {/* Subsection: Technical Pillars */}
      <ul>
        <li><strong>Sanctioned Meta API:</strong> Official Business Partner direct connection.</li>
        <li><strong>256-Bit SSL Encryption:</strong> Complete data security and DPDP compliance.</li>
        <li><strong>99.99% Uptime SLA:</strong> High-throughput event-driven microservices.</li>
        <li><strong>AI Automation Engine:</strong> Natural language processing for instant ticket resolution.</li>
      </ul>

      {/* Navigation Destination */}
      <footer>
        <Link to="/technology">Inspect Architecture & Technical Specs →</Link>
      </footer>
    </section>
  )
}

export function RecognitionPreview() {
  return (
    <section id="recognition-preview" aria-labelledby="recognition-title">
      <header>
        <h2 id="recognition-title">Institutional Recognition & Market Validation</h2>
        <p>Backed by Government innovation grants and proven across 200+ paying enterprise businesses.</p>
      </header>

      {/* Subsection: Validation Highlights */}
      <div>
        <article>
          <h3>₹10,00,000 TANSEED 5.0 Grant Winner</h3>
          <p>Sanctioned by StartupTN (Government of Tamil Nadu) for breakthrough automation infrastructure.</p>
        </article>
        <article>
          <h3>DPIIT Recognized Startup</h3>
          <p>Official Government of India recognition for innovation in SMB technology.</p>
        </article>
        <article>
          <h3>200+ Paying Customers</h3>
          <p>Automating 30L+ customer interactions across India and global markets.</p>
        </article>
      </div>

      {/* Navigation Destination */}
      <footer>
        <Link to="/company#recognition">View Official Grants & Documentation →</Link>
      </footer>
    </section>
  )
}

export function LeadershipPreview() {
  return (
    <section id="leadership-preview" aria-labelledby="leadership-title">
      <header>
        <h2 id="leadership-title">Founder-Led Engineering Team</h2>
        <p>We are a hands-on, 22+ member engineering team building every line of code without outsourcing.</p>
      </header>

      {/* Subsection: Leadership Highlight */}
      <div>
        <blockquote>
          <p>"We don’t build software for demos. We engineer fault-tolerant automation systems that SMBs can rely on every single second."</p>
          <cite>— Mohamed Rafiyudeen, Founder & CEO</cite>
        </blockquote>
        <p>[Graphic Placeholder: 5-Founder Hands-on Engineering Team Avatar Ring]</p>
      </div>

      {/* Navigation Destination */}
      <footer>
        <Link to="/company#leadership">Meet the Founders & Engineering Team →</Link>
      </footer>
    </section>
  )
}

export function ResourcesPreview() {
  return (
    <section id="resources-preview" aria-labelledby="resources-title">
      <header>
        <h2 id="resources-title">Curated Knowledge Hub</h2>
        <p>Architectural breakdowns, deployment guides, and documented case studies—zero marketing fluff.</p>
      </header>

      {/* Subsection: Lead Featured Publication */}
      <article>
        <h3>WhatsApp CRM vs. WhatsApp Business API: What SMBs Actually Need in 2026</h3>
        <p>Stop getting confused by corporate jargon. Here is the straightforward breakdown of why personal WhatsApp numbers fail at scale and how API automation fixes it.</p>
        <Link to="/resources#articles">Read Full Breakdown →</Link>
      </article>

      {/* Navigation Destination */}
      <footer>
        <Link to="/resources">Explore All Guides, Case Studies & News →</Link>
      </footer>
    </section>
  )
}

export function HomeFinalCTA() {
  return (
    <section id="home-final-cta" aria-labelledby="home-cta-title">
      <header>
        <h2 id="home-cta-title">Ready to Upgrade Your Customer Architecture?</h2>
        <p>Schedule a 30-minute architectural consultation with our engineering team. We will analyze your current workflow and map out an event-driven automation pipeline.</p>
      </header>

      {/* Subsection: Action & Trust Badges */}
      <div>
        <Link to="/book-demo">Book an Architectural Demo →</Link>
        <ul>
          <li>No sales pressure</li>
          <li>Direct founder access</li>
          <li>Custom architecture evaluation</li>
        </ul>
      </div>
    </section>
  )
}
