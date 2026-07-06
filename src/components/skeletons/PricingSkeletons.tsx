import { Link } from 'react-router-dom'

// PRICING PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Help SMBs choose transparent, modular automation plans without hidden fees.

export function PricingHero() {
  return (
    <section id="pricing-hero" aria-labelledby="pricing-hero-title">
      <header>
        <h1 id="pricing-hero-title">Transparent, Modular Pricing</h1>
        <p>No hidden aggregator commissions, no artificial seat limits, and no surprise API markups. Pay only for the automation modules and message throughput your business needs.</p>
      </header>
      <div>
        <Link to="#plans">Compare Tiered Plans →</Link>
        <Link to="#enterprise">Request Custom Enterprise Architecture →</Link>
      </div>
    </section>
  )
}

export function PricingPlans() {
  return (
    <section id="plans" aria-labelledby="plans-title">
      <header>
        <div>Tiered Architecture Plans</div>
        <h2 id="plans-title">Choose Your Operational Scale</h2>
        <p>Every plan includes direct Meta sanctioned API access, 256-bit SSL encryption, and our documented 99.99% uptime SLA.</p>
      </header>
      
      {/* Plans Roster */}
      <div>
        {/* Tier 1: Starter */}
        <article>
          <h3>Starter Plan</h3>
          <p>For emerging SMBs launching their first automated WhatsApp CRM and FAQ deflection.</p>
          <div><strong>₹2,999 / month</strong> // Billed Annually</div>
          <ul>
            <li>Ownchat Core Module (Shared Team Inbox)</li>
            <li>Up to 3 Team Agent Seats</li>
            <li>5,000 Automated Message Conversations / month</li>
            <li>Standard Email & Chat Support (24-hour SLA)</li>
          </ul>
          <Link to="/book-demo">Deploy Starter Plan →</Link>
        </article>

        {/* Tier 2: Growth (Featured) */}
        <article>
          <div>Badge: Most Popular</div>
          <h3>Growth Plan</h3>
          <p>For growing retail brands and restaurants needing native WhatsApp checkout and automated loyalty cashback.</p>
          <div><strong>₹7,999 / month</strong> // Billed Annually</div>
          <ul>
            <li>Ownchat + Owncart + OwnRewards Modules</li>
            <li>Up to 10 Team Agent Seats</li>
            <li>25,000 Automated Message Conversations / month</li>
            <li>Custom WhatsApp Catalog Setup & UPI Integration</li>
            <li>Priority Engineering Support (4-hour SLA)</li>
          </ul>
          <Link to="/book-demo">Deploy Growth Plan →</Link>
        </article>

        {/* Tier 3: Scale */}
        <article>
          <h3>Scale Plan</h3>
          <p>For high-volume multi-outlet chains and delivery operations requiring full SLA Kanban dispatch.</p>
          <div><strong>₹18,999 / month</strong> // Billed Annually</div>
          <ul>
            <li>Full Suite: Ownchat + Owncart + OwnRewards + OwnTask</li>
            <li>Unlimited Team Agent & Rider Dispatch Seats</li>
            <li>1,00,000+ Automated Message Conversations / month</li>
            <li>Dedicated Technical Account Manager</li>
            <li>1-on-1 Founder Architectural Review (1-hour SLA)</li>
          </ul>
          <Link to="/book-demo">Deploy Scale Plan →</Link>
        </article>
      </div>
    </section>
  )
}

export function PricingComparison() {
  return (
    <section id="comparison" aria-labelledby="comp-table-title">
      <header>
        <h2 id="comp-table-title">Detailed Plan Feature Comparison</h2>
        <p>An exhaustive line-by-line breakdown of capabilities across our Starter, Growth, and Scale tiers.</p>
      </header>
      
      {/* Comparison Table */}
      <table>
        <thead>
          <tr>
            <th>Feature / Capability</th>
            <th>Starter (₹2,999/mo)</th>
            <th>Growth (₹7,999/mo)</th>
            <th>Scale (₹18,999/mo)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Meta Sanctioned API Connection</td>
            <td>Yes (Tier-1 Direct)</td>
            <td>Yes (Tier-1 Direct)</td>
            <td>Yes (Tier-1 Direct)</td>
          </tr>
          <tr>
            <td>Shared Team Inbox & CRM</td>
            <td>3 Seats Included</td>
            <td>10 Seats Included</td>
            <td>Unlimited Seats</td>
          </tr>
          <tr>
            <td>WhatsApp Native Checkout Storefront (Owncart)</td>
            <td>No</td>
            <td>Yes (Full Catalog)</td>
            <td>Yes (Multi-Store Catalog)</td>
          </tr>
          <tr>
            <td>Automated Loyalty & Cashback Loops (OwnRewards)</td>
            <td>No</td>
            <td>Yes (Standard Tiers)</td>
            <td>Yes (Custom VIP Rules)</td>
          </tr>
          <tr>
            <td>SLA Kanban Dispatch & Rider Tracking (OwnTask)</td>
            <td>No</td>
            <td>No</td>
            <td>Yes (Full Fulfillment Suite)</td>
          </tr>
          <tr>
            <td>Uptime SLA Guarantee</td>
            <td>99.9% SLA</td>
            <td>99.99% SLA</td>
            <td>99.99% Backed SLA</td>
          </tr>
          <tr>
            <td>Support & Resolution SLA</td>
            <td>24-Hour Email SLA</td>
            <td>4-Hour Priority SLA</td>
            <td>1-Hour Dedicated Architect SLA</td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}

export function EnterpriseContact() {
  return (
    <section id="enterprise" aria-labelledby="ent-title">
      <header>
        <div>Custom Enterprise Deployment</div>
        <h2 id="ent-title">Need Custom Architecture or On-Premise Integration?</h2>
        <p>For enterprises processing over 5,00,000 messages per month or requiring custom ERP/POS middleware connectors, our engineering team architects bespoke infrastructure plans.</p>
      </header>
      <ul>
        <li>Custom SLA contracts and dedicated VPC cloud deployment</li>
        <li>Bespoke middleware connectors for SAP, Oracle, and custom legacy databases</li>
        <li>On-site engineering workshop and staff onboarding in Thiruvarur or your headquarters</li>
      </ul>
      <div>
        <Link to="/book-demo">Contact Enterprise Solutions Architects →</Link>
      </div>
    </section>
  )
}

export function PricingFAQ() {
  return (
    <section id="pricing-faq" aria-labelledby="p-faq-title">
      <header>
        <h2 id="p-faq-title">Pricing Frequently Asked Questions</h2>
        <p>Transparent answers regarding billing, Meta API conversation fees, and contract terms.</p>
      </header>
      
      {/* FAQs */}
      <div>
        <details>
          <summary>Are Meta WhatsApp conversation charges included in the subscription?</summary>
          <p>No. Meta charges conversation fees directly based on standard official country rates (Marketing, Utility, Service). We pass through Meta's exact official rates with zero markup or hidden handling fees.</p>
        </details>
        <details>
          <summary>Can I upgrade or downgrade my plan mid-cycle?</summary>
          <p>Yes. Our subscription engine allows you to seamlessly upgrade or add additional agent seats at any time with pro-rated billing.</p>
        </details>
        <details>
          <summary>Is there a setup or implementation fee?</summary>
          <p>For Starter and Growth plans, self-serve setup and standard onboarding assistance are completely free. For Scale and custom Enterprise plans, we offer dedicated white-glove engineering onboarding for a nominal one-time architectural fee.</p>
        </details>
      </div>
    </section>
  )
}

export function PricingCTA() {
  return (
    <section id="pricing-cta" aria-labelledby="p-cta-title">
      <header>
        <h2 id="p-cta-title">Ready to Eliminate Aggregator Fees?</h2>
        <p>Schedule a transparent consultation with our team to calculate your exact ROI and savings.</p>
      </header>
      <div>
        <Link to="/book-demo">Book a Demo & ROI Calculation →</Link>
        <Link to="/products">Review Product Ecosystem →</Link>
      </div>
    </section>
  )
}
