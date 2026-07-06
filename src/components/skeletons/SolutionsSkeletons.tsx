import { Link } from 'react-router-dom'

// SOLUTIONS PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Explain industry solutions across high-throughput SMB verticals.

export function SolutionsHero() {
  return (
    <section id="solutions-hero" aria-labelledby="solutions-hero-title">
      <header>
        <h1 id="solutions-hero-title">Purpose-Built Industry Solutions</h1>
        <p>Pre-engineered automation workflows, SLA dispatch boards, and WhatsApp commerce funnels tailored specifically for Restaurants, Retail brands, and Local Delivery operations.</p>
      </header>
      <div>
        <Link to="/book-demo">Request Vertical Walkthrough →</Link>
        <Link to="#use-cases">Explore Cross-Industry Use Cases →</Link>
      </div>
    </section>
  )
}

export function RestaurantSolution() {
  return (
    <section id="restaurants" aria-labelledby="restaurants-title">
      <header>
        <div>Vertical: Restaurants & Food Services</div>
        <h2 id="restaurants-title">Turn WhatsApp Into Your Digital Maitre D' & POS</h2>
        <p>Eliminate 30% aggregator commissions by taking direct food orders, automating table reservations, and running VIP loyalty programs natively on WhatsApp.</p>
      </header>

      {/* Vertical Workflow Steps */}
      <ol>
        <li><strong>QR Table Ordering:</strong> Guests scan table QR to launch interactive WhatsApp menu with instant UPI billing.</li>
        <li><strong>Kitchen Kanban Dispatch:</strong> Orders route instantly to kitchen staff monitors with countdown SLAs.</li>
        <li><strong>Automated Feedback & Reviews:</strong> Post-meal chat triggers feedback collection and Google Review routing.</li>
        <li><strong>VIP Cashback Loyalty:</strong> Automated cashback points credited to diner's WhatsApp profile for their next visit.</li>
      </ol>

      {/* Graphic Placeholder */}
      <div>[Graphic Placeholder: Restaurant Table QR Ordering to Kitchen Kanban Workflow]</div>

      {/* Vertical CTA */}
      <footer>
        <Link to="/book-demo">Book Restaurant Solution Demo →</Link>
      </footer>
    </section>
  )
}

export function RetailSolution() {
  return (
    <section id="retail" aria-labelledby="retail-title">
      <header>
        <div>Vertical: Retail & D2C Brands</div>
        <h2 id="retail-title">High-Conversion Conversational Commerce</h2>
        <p>Turn Instagram followers and website visitors into repeat buyers with native WhatsApp catalogs, automated abandoned cart recovery, and personalized flash sales.</p>
      </header>

      {/* Vertical Workflow Steps */}
      <ol>
        <li><strong>Click-to-WhatsApp Ads:</strong> Route paid social ad clicks directly into personalized automated shopping assistants.</li>
        <li><strong>In-Chat Product Catalog:</strong> Display dynamic inventory with real-time stock verification and variants.</li>
        <li><strong>1-Click WhatsApp Checkout:</strong> Frictionless checkout drawer with pre-filled shipping and instant UPI payment.</li>
        <li><strong>Automated Re-engagement:</strong> Smart triggers for replenishment reminders and birthday reward vouchers.</li>
      </ol>

      {/* Graphic Placeholder */}
      <div>[Graphic Placeholder: Retail D2C Click-to-WhatsApp Ad to In-Chat Checkout Flow]</div>

      {/* Vertical CTA */}
      <footer>
        <Link to="/book-demo">Book Retail & D2C Solution Demo →</Link>
      </footer>
    </section>
  )
}

export function LocalDeliverySolution() {
  return (
    <section id="delivery" aria-labelledby="delivery-title">
      <header>
        <div>Vertical: Local Delivery & Hyperlocal Fulfillment</div>
        <h2 id="delivery-title">12-Minute SLA Dispatch & Rider Orchestration</h2>
        <p>Coordinate hyperlocal deliveries with automated rider assignment, real-time live location sharing, and instant WhatsApp status updates for customers.</p>
      </header>

      {/* Vertical Workflow Steps */}
      <ol>
        <li><strong>Automated Order Ingestion:</strong> Centralize orders from WhatsApp, phone calls, and web forms into one queue.</li>
        <li><strong>Smart Rider Assignment:</strong> Automatically dispatch orders to the nearest available delivery partner based on zone.</li>
        <li><strong>Live WhatsApp Tracking:</strong> Customers receive live tracking links and automated milestone alerts (Picked Up, Arriving).</li>
        <li><strong>Proof of Delivery & SLA Audit:</strong> Digital delivery confirmation with automated SLA exception reporting.</li>
      </ol>

      {/* Graphic Placeholder */}
      <div>[Graphic Placeholder: Hyperlocal Live Dispatch Dashboard & WhatsApp Tracking Alert]</div>

      {/* Vertical CTA */}
      <footer>
        <Link to="/book-demo">Book Local Delivery Solution Demo →</Link>
      </footer>
    </section>
  )
}

export function SolutionsUseCases() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-title">
      <header>
        <h2 id="use-cases-title">Cross-Industry Use Case Matrix</h2>
        <p>How our event-driven messaging engine adapts across diverse operational challenges.</p>
      </header>

      {/* Use Case Grid */}
      <div>
        <article>
          <h3>Automated Customer Support & FAQ Deflection</h3>
          <p>Resolve up to 78% of routine customer inquiries instantly using AI-driven conversational workflows without human intervention.</p>
        </article>
        <article>
          <h3>High-Throughput Festival Campaign Broadcasts</h3>
          <p>Send sanctioned promotional broadcasts to 50,000+ customers simultaneously during Diwali and Pongal with zero spam bans.</p>
        </article>
        <article>
          <h3>Automated Payment Collection & Invoicing</h3>
          <p>Generate dynamic UPI payment links inside chat and send automated payment receipt confirmations instantly.</p>
        </article>
        <article>
          <h3>Multi-Branch Franchise Orchestration</h3>
          <p>Manage 20+ outlet locations from a single centralized admin dashboard with location-based chat routing.</p>
        </article>
      </div>
    </section>
  )
}

export function SolutionsBenefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title">
      <header>
        <h2 id="benefits-title">Documented Operational Impact</h2>
        <p>Why Tier-2 and Tier-3 enterprises switch to iEYAL Solutions for their core infrastructure.</p>
      </header>

      {/* Benefits Matrix */}
      <ul>
        <li><strong>30% Reduction in Operational Costs:</strong> By replacing third-party aggregator commissions and manual support staff.</li>
        <li><strong>3x Faster Response SLAs:</strong> Average customer response time reduced from 45 minutes to under 3 seconds.</li>
        <li><strong>40% Increase in Repeat Orders:</strong> Driven by automated WhatsApp loyalty cashback and referral loops.</li>
        <li><strong>Zero Data Lock-in:</strong> Complete ownership of your customer database and exportable conversation analytics.</li>
      </ul>

      <div>[Illustration Placeholder: Documented Operational Metrics & ROI Growth Curve]</div>
    </section>
  )
}

export function SolutionsCTA() {
  return (
    <section id="solutions-cta" aria-labelledby="solutions-cta-title">
      <header>
        <h2 id="solutions-cta-title">Ready to Architect Your Industry Solution?</h2>
        <p>Our solutions architects will analyze your vertical workflow and build a custom implementation blueprint.</p>
      </header>
      <div>
        <Link to="/book-demo">Schedule Custom Vertical Consultation →</Link>
        <Link to="/products">Explore Underlying Product Ecosystem →</Link>
      </div>
    </section>
  )
}
