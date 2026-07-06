import { Link } from 'react-router-dom'

// PRODUCTS PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Present the complete product ecosystem and definitive explanations.

export function ProductsHero() {
  return (
    <section id="products-hero" aria-labelledby="products-hero-title">
      <header>
        <h1 id="products-hero-title">The Complete Product Ecosystem</h1>
        <p>Four specialized messaging products united on a single Meta-sanctioned API engine to automate customer acquisition, commerce, retention, and SLA fulfillment.</p>
      </header>
      <div>
        <Link to="/book-demo">Request Custom Product Demo →</Link>
        <Link to="#product-comparison">Compare Specifications →</Link>
      </div>
    </section>
  )
}

export function ProductsIntroduction() {
  return (
    <section id="products-intro" aria-labelledby="products-intro-title">
      <header>
        <h2 id="products-intro-title">Why Modular Architecture Beats Monoliths</h2>
        <p>Traditional SMB software forces you to stitch together 5 different tools with fragile Zapier zaps. iEYAL provides four native WhatsApp modules that share the same database, customer profiles, and event queue.</p>
      </header>
      <div>[Illustration Placeholder: Modular Architecture vs. Fragmented Tooling]</div>
    </section>
  )
}

export function OwnchatSection() {
  return (
    <section id="ownchat" aria-labelledby="ownchat-title">
      <header>
        <div>Badge: Live Product</div>
        <h2 id="ownchat-title">Ownchat — WhatsApp CRM & Automation Engine</h2>
        <p>Turn your WhatsApp Business number into a collaborative team inbox with automated lead qualification, instant FAQs, and targeted campaign broadcasts.</p>
      </header>
      
      {/* Core Capabilities */}
      <ul>
        <li><strong>Shared Team Inbox:</strong> Route customer chats to sales, support, or billing agents without collision.</li>
        <li><strong>Automated Campaign Broadcasts:</strong> Send personalized promotional broadcasts with 98% open rates.</li>
        <li><strong>AI Lead Qualification:</strong> Capture requirements and qualify leads 24/7 before routing to human agents.</li>
        <li><strong>CRM Contact Management:</strong> Maintain full conversation history, tags, and custom attributes.</li>
      </ul>

      {/* Interactive Simulation / Graphic Placeholder */}
      <div>[Graphic Placeholder: Live Interactive Chat Simulator & Shared Inbox Routing]</div>

      {/* CTA */}
      <footer>
        <Link to="/book-demo">Book an Ownchat Walkthrough →</Link>
      </footer>
    </section>
  )
}

export function OwncartSection() {
  return (
    <section id="owncart" aria-labelledby="owncart-title">
      <header>
        <div>Badge: Beta</div>
        <h2 id="owncart-title">Owncart — In-Chat Commerce Storefront</h2>
        <p>A Shopify alternative built for India-first commerce. Let customers browse catalogs, add items to cart, and complete checkout natively inside WhatsApp.</p>
      </header>
      
      {/* Core Capabilities */}
      <ul>
        <li><strong>Native WhatsApp Catalog:</strong> Synchronize inventory and display rich product cards natively in chat.</li>
        <li><strong>In-Chat Checkout Drawer:</strong> Eliminate browser redirects with instant 1-click WhatsApp checkout.</li>
        <li><strong>Automated Cart Recovery:</strong> Trigger automated reminders for abandoned shopping carts.</li>
        <li><strong>UPI & Payment Gateway Integration:</strong> Accept UPI, card, and net banking payments instantly.</li>
      </ul>

      {/* Graphic Placeholder */}
      <div>[Graphic Placeholder: Native WhatsApp Shopping Catalog & Checkout Drawer]</div>

      {/* CTA */}
      <footer>
        <Link to="/book-demo">Request Owncart Beta Access →</Link>
      </footer>
    </section>
  )
}

export function OwnRewardsSection() {
  return (
    <section id="ownrewards" aria-labelledby="ownrewards-title">
      <header>
        <div>Badge: Beta</div>
        <h2 id="ownrewards-title">OwnRewards — Smart Loyalty & Referrals</h2>
        <p>Turn one-time buyers into lifelong repeat customers with automated cashback points, tiered rewards, and viral referral loops on WhatsApp.</p>
      </header>
      
      {/* Core Capabilities */}
      <ul>
        <li><strong>Automated Points Calculation:</strong> Credit loyalty points instantly upon purchase confirmation.</li>
        <li><strong>Tiered VIP Rewards:</strong> Create automated progression milestones (Silver, Gold, Platinum).</li>
        <li><strong>WhatsApp Referral Loops:</strong> Empower customers to share custom referral links with instant bonus credit.</li>
        <li><strong>Automated Feedback Surveys:</strong> Trigger post-purchase CSAT and NPS surveys with high response rates.</li>
      </ul>

      {/* Graphic Placeholder */}
      <div>[Graphic Placeholder: Automated Loyalty Points & Cashback Notification Loop]</div>

      {/* CTA */}
      <footer>
        <Link to="/book-demo">Request OwnRewards Beta Access →</Link>
      </footer>
    </section>
  )
}

export function OwnTaskSection() {
  return (
    <section id="owntask" aria-labelledby="owntask-title">
      <header>
        <div>Badge: Beta</div>
        <h2 id="owntask-title">OwnTask — SLA Workflow & Fulfillment Engine</h2>
        <p>Organize internal operations and automate fulfillment. Connect customer chat orders directly to staff dispatch Kanban boards with live SLA tracking.</p>
      </header>
      
      {/* Core Capabilities */}
      <ul>
        <li><strong>SLA Kanban Boards:</strong> Visual task boards tracking orders from placement to preparation and dispatch.</li>
        <li><strong>Automated Staff Alerts:</strong> Notify kitchen, warehouse, or delivery staff instantly on new orders.</li>
        <li><strong>Live Customer Status Updates:</strong> Trigger automatic WhatsApp notifications as order status changes.</li>
        <li><strong>Escalation & Uptime Monitoring:</strong> Automatically alert managers if SLAs exceed thresholds.</li>
      </ul>

      {/* Graphic Placeholder */}
      <div>[Graphic Placeholder: Live SLA Dispatch Kanban Board & Order Fulfillment Tracking]</div>

      {/* CTA */}
      <footer>
        <Link to="/book-demo">Request OwnTask Beta Access →</Link>
      </footer>
    </section>
  )
}

export function ProductComparison() {
  return (
    <section id="product-comparison" aria-labelledby="comparison-title">
      <header>
        <h2 id="comparison-title">Comprehensive Product Comparison</h2>
        <p>See how our 4 modules cover the entire end-to-end customer lifecycle.</p>
      </header>
      
      {/* Comparison Table Skeleton */}
      <table>
        <thead>
          <tr>
            <th>Feature / Capability</th>
            <th>Ownchat</th>
            <th>Owncart</th>
            <th>OwnRewards</th>
            <th>OwnTask</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Shared Team Inbox</td>
            <td>Yes</td>
            <td>Yes (Order context)</td>
            <td>Yes (Support context)</td>
            <td>Yes (Dispatch context)</td>
          </tr>
          <tr>
            <td>Native WhatsApp Catalog</td>
            <td>No</td>
            <td>Yes (Full catalog)</td>
            <td>No</td>
            <td>No</td>
          </tr>
          <tr>
            <td>Automated Cashback Points</td>
            <td>No</td>
            <td>Yes (At checkout)</td>
            <td>Yes (Core engine)</td>
            <td>No</td>
          </tr>
          <tr>
            <td>SLA Kanban Dispatch</td>
            <td>No</td>
            <td>No</td>
            <td>No</td>
            <td>Yes (Full workflow)</td>
          </tr>
          <tr>
            <td>Sanctioned Meta API Access</td>
            <td>Yes</td>
            <td>Yes</td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}

export function IntegrationFlow() {
  return (
    <section id="integration-flow" aria-labelledby="integration-title">
      <header>
        <h2 id="integration-title">Event-Driven Integration Architecture</h2>
        <p>How message events flow from Meta Business Servers through our microservices pipeline into your operational CRM.</p>
      </header>

      {/* Pipeline Steps */}
      <ol>
        <li><strong>Step 1: Webhook Ingestion:</strong> Encrypted payload received from Meta Business API in &lt;50ms.</li>
        <li><strong>Step 2: Event Classification:</strong> NLP engine categorizes intent (Support, Order, Inquiry, Feedback).</li>
        <li><strong>Step 3: Database & State Sync:</strong> Customer profile and order history updated across all modules simultaneously.</li>
        <li><strong>Step 4: Automated Execution:</strong> Instant automated response, checkout drawer trigger, or task creation.</li>
        <li><strong>Step 5: Human Escalation:</strong> Seamless handoff to live agent dashboard if complex intervention is required.</li>
      </ol>

      <div>[Illustration Placeholder: 5-Stage Event-Driven Architecture Flowchart]</div>
    </section>
  )
}

export function ProductsFAQs() {
  return (
    <section id="products-faqs" aria-labelledby="products-faqs-title">
      <header>
        <h2 id="products-faqs-title">Frequently Asked Questions</h2>
        <p>Everything you need to know about implementing and scaling our product suite.</p>
      </header>

      {/* FAQ Items */}
      <div>
        <details>
          <summary>Can I use Ownchat without migrating my existing WhatsApp business number?</summary>
          <p>Yes. We assist in upgrading your existing number to the official WhatsApp Business API without downtime or loss of existing contacts.</p>
        </details>
        <details>
          <summary>How does Owncart compare to a standard Shopify store?</summary>
          <p>Owncart operates natively inside WhatsApp, eliminating browser drop-offs and friction. It is specifically built for India-first conversational commerce where customers prefer chatting before buying.</p>
        </details>
        <details>
          <summary>Can I subscribe to individual modules or do I need the full suite?</summary>
          <p>Our architecture is completely modular. You can start with Ownchat for customer engagement and seamlessly activate Owncart, OwnRewards, or OwnTask as your operations scale.</p>
        </details>
        <details>
          <summary>What are the SLA guarantees for message delivery and uptime?</summary>
          <p>We provide a backed 99.99% uptime SLA with direct Meta Tier-1 webhook ingestion, ensuring zero dropped messages during peak festival traffic.</p>
        </details>
      </div>
    </section>
  )
}

export function ProductsCTA() {
  return (
    <section id="products-cta" aria-labelledby="products-cta-title">
      <header>
        <h2 id="products-cta-title">Ready to Deploy Your Product Suite?</h2>
        <p>Our engineering team will help you configure the exact combination of modules required for your business workflow.</p>
      </header>
      <div>
        <Link to="/book-demo">Schedule Product Demo & Architecture Mapping →</Link>
        <Link to="/pricing">Review Transparent Pricing Plans →</Link>
      </div>
    </section>
  )
}
