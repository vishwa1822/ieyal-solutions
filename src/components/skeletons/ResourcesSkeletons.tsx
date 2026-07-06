import { Link } from 'react-router-dom'

// RESOURCES PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Educational content, architectural breakdowns, case studies, and documentation.

export function ResourcesHero() {
  return (
    <section id="resources-hero" aria-labelledby="resources-hero-title">
      <header>
        <h1 id="resources-hero-title">Curated Knowledge & Architectural Guides</h1>
        <p>No generic marketing fluff or outsourced copywriting. Explore practical architectural breakdowns, documented SMB deployment case studies, and technical API guides written directly by our engineering founders.</p>
      </header>
      <div>
        <Link to="#articles">Browse Featured Articles →</Link>
        <Link to="#case-studies">Review Case Studies →</Link>
      </div>
    </section>
  )
}

export function FeaturedArticles() {
  return (
    <section id="articles" aria-labelledby="articles-title">
      <header>
        <div>Architectural Insights</div>
        <h2 id="articles-title">Featured Technical Guides</h2>
        <p>In-depth breakdowns on conversational commerce, WhatsApp Business API scaling, and event-driven automation design.</p>
      </header>
      
      {/* Articles Grid */}
      <div>
        <article>
          <div>Category: Architecture Guide // 6 min read</div>
          <h3>WhatsApp CRM vs. WhatsApp Business API: What SMBs Actually Need in 2026</h3>
          <p>Stop getting confused by corporate jargon. Here is the straightforward breakdown of why personal WhatsApp numbers fail at scale and how API automation fixes it.</p>
          <div>Keywords: META_API, SMB_SCALE, AUTOMATION</div>
          <Link to="/products#ownchat">Read Full Breakdown →</Link>
        </article>

        <article>
          <div>Category: Commerce Strategy // 5 min read</div>
          <h3>Why WhatsApp In-Chat Commerce is Beating Shopify in Tier-2 India</h3>
          <p>An empirical analysis of customer drop-off rates on mobile web browsers versus native conversational checkout drawers.</p>
          <Link to="/products#owncart">Read Full Guide →</Link>
        </article>

        <article>
          <div>Category: Operational SLA // 7 min read</div>
          <h3>How to Automate 30L+ Customer Interactions Without Missing an SLA</h3>
          <p>The backend engineering principles and event queue topology behind fault-tolerant high-throughput SMB automation.</p>
          <Link to="/products#owntask">Read Full Technical Guide →</Link>
        </article>
      </div>
    </section>
  )
}

export function CaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="cases-title">
      <header>
        <div>Documented Outcomes</div>
        <h2 id="cases-title">Verified SMB Case Studies</h2>
        <p>Real businesses, documented deployments, and audited operational transformations.</p>
      </header>
      
      {/* Case Studies Roster */}
      <div>
        <article>
          <div>Vertical: Multi-Outlet Restaurant Chain</div>
          <h3>How a 12-Outlet Restaurant Chain Eliminated Aggregator Commissions & Saved 30%</h3>
          <p>By migrating from third-party delivery apps to an Owncart + OwnTask WhatsApp ordering engine, this chain captured 15,000 direct diners in 90 days.</p>
          <ul>
            <li><strong>30%</strong> Commission Saved</li>
            <li><strong>4.8x</strong> Repeat Order Frequency</li>
            <li><strong>&lt;3 sec</strong> Average Order Confirmation SLA</li>
          </ul>
          <Link to="/solutions#restaurants">Read Full Case Study →</Link>
        </article>

        <article>
          <div>Vertical: D2C Fashion Brand</div>
          <h3>Scaling Diwali Campaign Sales by 240% Using Sanctioned WhatsApp Broadcasts</h3>
          <p>How an emerging fashion brand leveraged Ownchat and OwnRewards to run personalized festival broadcasts with 98% open rates and zero spam bans.</p>
          <ul>
            <li><strong>240%</strong> YoY Diwali Sales Growth</li>
            <li><strong>98%</strong> Broadcast Open Rate</li>
            <li><strong>18%</strong> Instant In-Chat Conversion Rate</li>
          </ul>
          <Link to="/solutions#retail">Read Full Case Study →</Link>
        </article>
      </div>
    </section>
  )
}

export function ResourcesNews() {
  return (
    <section id="news" aria-labelledby="news-title">
      <header>
        <div>Company Announcements</div>
        <h2 id="news-title">In the News & Press Releases</h2>
        <p>Official announcements regarding government grants, product releases, and ecosystem expansion.</p>
      </header>
      
      {/* News Roster */}
      <div>
        <article>
          <time dateTime="2025-11-15">November 2025</time>
          <h3>iEYAL Solutions Awarded ₹10,00,000 TANSEED 5.0 Innovation Grant by StartupTN</h3>
          <p>Honored by the Government of Tamil Nadu for building breakthrough SMB automation infrastructure from Thiruvarur.</p>
        </article>
        <article>
          <time dateTime="2025-08-20">August 2025</time>
          <h3>Official DPIIT Recognition Granted by Ministry of Commerce & Industry</h3>
          <p>Sanctioned as a recognized Indian startup innovating in enterprise cloud messaging and AI workflows.</p>
        </article>
      </div>
    </section>
  )
}

export function ResourcesDownloads() {
  return (
    <section id="downloads" aria-labelledby="downloads-title">
      <header>
        <div>Media Kit & Assets</div>
        <h2 id="downloads-title">Downloads & Technical Documentation</h2>
        <p>Everything journalists, partners, and systems integrators need to reference our brand and architecture.</p>
      </header>
      
      {/* Downloads List */}
      <ul>
        <li>
          <strong>Official Brand Guidelines & Logo Kit (.ZIP)</strong> — High-resolution vector logos, color tokens, and typography specifications.
        </li>
        <li>
          <strong>iEYAL Solutions Enterprise Architecture Whitepaper (.PDF)</strong> — Comprehensive 24-page technical overview of our event-driven infrastructure.
        </li>
        <li>
          <strong>Meta Business API Compliance & Security Overview (.PDF)</strong> — Detailed audit report on our 256-bit encryption and DPDP compliance.
        </li>
      </ul>
    </section>
  )
}

export function ResourcesFAQs() {
  return (
    <section id="faqs" aria-labelledby="faqs-title">
      <header>
        <h2 id="faqs-title">Frequently Asked Questions</h2>
        <p>Answers regarding our publication standards, citation policies, and documentation.</p>
      </header>
      
      {/* FAQs */}
      <div>
        <details>
          <summary>Can we cite or reproduce iEYAL architectural diagrams in our publications?</summary>
          <p>Yes. You are free to cite our technical breakdowns and diagrams with proper attribution and a canonical backlink to our official documentation.</p>
        </details>
        <details>
          <summary>How frequently are new case studies and technical articles published?</summary>
          <p>Our engineering founders publish new architectural breakdowns and audited client case studies on a bi-weekly schedule.</p>
        </details>
      </div>
    </section>
  )
}

export function ResourcesCTA() {
  return (
    <section id="resources-cta" aria-labelledby="res-cta-title">
      <header>
        <h2 id="res-cta-title">Need Custom Architectural Guidance?</h2>
        <p>If our written guides don't cover your specific operational challenge, book a 1-on-1 session with our solutions architects.</p>
      </header>
      <div>
        <Link to="/book-demo">Schedule Architectural Consultation →</Link>
        <Link to="/contact">Contact Our Press & Media Team →</Link>
      </div>
    </section>
  )
}
