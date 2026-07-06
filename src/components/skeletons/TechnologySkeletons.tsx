import { Link } from 'react-router-dom'

// TECHNOLOGY PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Explain the technical foundation, security, scalability, and API architecture.

export function TechnologyHero() {
  return (
    <section id="technology-hero" aria-labelledby="tech-hero-title">
      <header>
        <h1 id="tech-hero-title">The Enterprise Technical Foundation</h1>
        <p>Built on sanctioned Meta Business Partner API infrastructure, event-driven microservices, 256-bit SSL encryption, and 99.99% uptime SLAs for fault-tolerant SMB automation.</p>
      </header>
      <div>
        <Link to="/book-demo">Request Technical Architecture Review →</Link>
        <Link to="#architecture">Inspect System Diagram →</Link>
      </div>
    </section>
  )
}

export function PlatformOverview() {
  return (
    <section id="platform-overview" aria-labelledby="overview-title">
      <header>
        <h2 id="overview-title">Event-Driven Microservices Architecture</h2>
        <p>Why we rejected monolithic software design. Our platform is decoupled into specialized event producers and consumers that handle millions of webhook events without latency degradation.</p>
      </header>
      <div>[Illustration Placeholder: Decoupled Microservices & Event Queue Topology]</div>
    </section>
  )
}

export function MessagingInfrastructure() {
  return (
    <section id="messaging-infrastructure" aria-labelledby="messaging-title">
      <header>
        <div>Sanctioned Meta Business Partner API</div>
        <h2 id="messaging-title">Tier-1 Direct Webhook Ingestion</h2>
        <p>We do not use unofficial scrapers or fragile grey-market WhatsApp web wrappers. Our infrastructure connects directly to Meta's Cloud API servers via sanctioned OAuth authentication.</p>
      </header>
      
      {/* Infrastructure Highlights */}
      <ul>
        <li><strong>Zero Account Ban Risk:</strong> 100% compliant with Meta Business messaging policies and rate limits.</li>
        <li><strong>Sub-50ms Webhook Latency:</strong> Dedicated ingress servers ensuring instantaneous message reception.</li>
        <li><strong>High-Throughput Concurrency:</strong> Engineered to handle 10,000+ concurrent customer messages per second.</li>
        <li><strong>Automated Template Management:</strong> Direct API submission and approval tracking for WhatsApp broadcast templates.</li>
      </ul>

      <div>[Graphic Placeholder: Meta Cloud API Tier-1 Direct Ingestion Pipeline]</div>
    </section>
  )
}

export function AIAutomation() {
  return (
    <section id="ai-automation" aria-labelledby="ai-title">
      <header>
        <h2 id="ai-title">Contextual AI & Natural Language Processing</h2>
        <p>Our automation engine goes beyond dumb keyword triggers. We deploy fine-tuned NLP models that understand multilingual conversational context across English, Tamil, and Hindi.</p>
      </header>
      
      {/* AI Engine Capabilities */}
      <ul>
        <li><strong>Intent Classification:</strong> Instantly categorize customer messages into Support, Billing, Order, or General inquiries.</li>
        <li><strong>Entity Extraction:</strong> Automatically parse order IDs, delivery addresses, and phone numbers from unstructured chat text.</li>
        <li><strong>Sentiment Analysis:</strong> Detect frustrated customers and automatically escalate their chat to senior human managers.</li>
        <li><strong>Zero Hallucination Guardrails:</strong> Strict RAG (Retrieval-Augmented Generation) constrained strictly to your business FAQs and catalog.</li>
      </ul>

      <div>[Graphic Placeholder: Multilingual NLP Intent Extraction & Guardrail Flow]</div>
    </section>
  )
}

export function TechArchitecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-title">
      <header>
        <h2 id="architecture-title">End-to-End System Architecture</h2>
        <p>A comprehensive technical diagram of how data flows across our messaging gateway, database layer, and third-party CRM connectors.</p>
      </header>
      
      {/* Architecture Layers */}
      <div>
        <article>
          <h3>Layer 1: Ingress & Webhook Gateway</h3>
          <p>Rate-limited API endpoints with SSL termination and DDoS mitigation.</p>
        </article>
        <article>
          <h3>Layer 2: Event Message Broker</h3>
          <p>Distributed pub/sub queue ensuring zero message loss during traffic spikes.</p>
        </article>
        <article>
          <h3>Layer 3: Core Processing Microservices</h3>
          <p>Isolated worker nodes handling CRM state, cart calculation, and loyalty rules.</p>
        </article>
        <article>
          <h3>Layer 4: Data Persistence & Caching</h3>
          <p>Encrypted PostgreSQL relational data stores paired with high-speed Redis caching.</p>
        </article>
      </div>

      <div>[Illustration Placeholder: Detailed 4-Layer System Architecture Blueprint]</div>
    </section>
  )
}

export function TechSecurity() {
  return (
    <section id="security" aria-labelledby="security-title">
      <header>
        <div>Bank-Grade Enterprise Security</div>
        <h2 id="security-title">Zero-Tolerance Security & Compliance</h2>
        <p>Your customer conversation data is your most valuable asset. We enforce rigorous encryption and data privacy standards across every layer of our infrastructure.</p>
      </header>
      
      {/* Security Pillars */}
      <ul>
        <li><strong>256-Bit SSL/TLS Encryption:</strong> All data in transit and at rest is encrypted using industry-standard AES-256 protocols.</li>
        <li><strong>DPDP Act Compliance:</strong> Full compliance with India's Digital Personal Data Protection Act with explicit consent management.</li>
        <li><strong>Role-Based Access Control (RBAC):</strong> Granular permissions ensuring team agents only access assigned customer threads.</li>
        <li><strong>Automated Daily Backups:</strong> Point-in-time database recovery with geo-redundant storage archives.</li>
      </ul>

      <div>[Graphic Placeholder: Security Seals, AES-256 Encryption & DPDP Compliance Badge]</div>
    </section>
  )
}

export function TechScalability() {
  return (
    <section id="scalability" aria-labelledby="scalability-title">
      <header>
        <div>99.99% Uptime SLA Guarantee</div>
        <h2 id="scalability-title">Engineered for High-Throughput Reliability</h2>
        <p>Whether you process 100 messages a day or 1,000,000 during a flash sale, our auto-scaling cloud infrastructure ensures zero downtime or degraded performance.</p>
      </header>
      
      {/* Scalability Specs */}
      <ul>
        <li><strong>Auto-Scaling Worker Nodes:</strong> Compute capacity dynamically expands within seconds of traffic surge detection.</li>
        <li><strong>Multi-Region Cloud Redundancy:</strong> Distributed server clusters ensuring failover protection across availability zones.</li>
        <li><strong>Real-Time Telemetry & Monitoring:</strong> 24/7 automated alerting and health checks across all API gateways.</li>
        <li><strong>Documented 99.99% Uptime:</strong> Audited historical SLA uptime across all deployed enterprise clients.</li>
      </ul>

      <div>[Graphic Placeholder: Real-Time Telemetry Dashboard & Uptime Graph]</div>
    </section>
  )
}

export function TechIntegration() {
  return (
    <section id="integration" aria-labelledby="integration-title">
      <header>
        <h2 id="integration-title">Seamless Developer API & Webhook Integrations</h2>
        <p>Connect iEYAL Solutions directly into your existing ERP, CRM, POS, or custom backend software using our RESTful developer APIs and outgoing webhooks.</p>
      </header>
      
      {/* Integration Capabilities */}
      <div>
        <article>
          <h3>RESTful Developer API</h3>
          <p>Programmatically trigger WhatsApp messages, retrieve conversation logs, and update customer profiles from your backend.</p>
        </article>
        <article>
          <h3>Outgoing Event Webhooks</h3>
          <p>Subscribe to real-time event notifications (message received, order placed, payment verified) sent directly to your server endpoints.</p>
        </article>
        <article>
          <h3>Native POS & ERP Connectors</h3>
          <p>Pre-built integrations for leading Indian POS systems, Zoho CRM, Salesforce, and WooCommerce.</p>
        </article>
      </div>

      <div>[Illustration Placeholder: API Code Snippet & Webhook Endpoint Configuration]</div>
    </section>
  )
}

export function TechnologyCTA() {
  return (
    <section id="technology-cta" aria-labelledby="tech-cta-title">
      <header>
        <h2 id="tech-cta-title">Ready to Inspect Our Technical Documentation?</h2>
        <p>Schedule a technical deep-dive with our core engineering architects or request access to our developer API reference.</p>
      </header>
      <div>
        <Link to="/book-demo">Book Technical Architecture Deep-Dive →</Link>
        <Link to="/products">Explore Built-In Product Suite →</Link>
      </div>
    </section>
  )
}
