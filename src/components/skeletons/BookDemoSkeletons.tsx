import { Link } from 'react-router-dom'

// BOOK DEMO PAGE SKELETON COMPONENTS
// Structural blueprint only — Zero UI styling, zero visual polish, zero animations.
// Purpose: Final destination of the user journey (Landing -> Understanding -> Exploration -> Trust -> Decision -> Book Demo).

export function BookDemoHero() {
  return (
    <section id="book-demo-hero" aria-labelledby="demo-hero-title">
      <header>
        <h1 id="demo-hero-title">Schedule an Architectural Consultation</h1>
        <p>You are not booking a sales pitch. You are booking a 30-minute 1-on-1 session with our core engineering founders to evaluate your current customer workflow and map out an automated event-driven messaging architecture.</p>
      </header>
      <ul>
        <li>Direct Founder & Engineering Architect Access</li>
        <li>Custom Workflow Audit & Bottleneck Analysis</li>
        <li>Transparent ROI & Aggregator Fee Savings Calculation</li>
      </ul>
    </section>
  )
}

export function BookDemoForm() {
  return (
    <section id="demo-form" aria-labelledby="form-title">
      <header>
        <h2 id="form-title">Consultation Request Form</h2>
        <p>Please provide your basic operational parameters so we can prepare your custom architectural review prior to the call.</p>
      </header>
      
      {/* Skeleton Form */}
      <form>
        <div>
          <label htmlFor="fullName">Full Name *</label>
          <input type="text" id="fullName" name="fullName" required placeholder="e.g., Rajesh Kumar" />
        </div>

        <div>
          <label htmlFor="workEmail">Work Email *</label>
          <input type="email" id="workEmail" name="workEmail" required placeholder="rajesh@company.com" />
        </div>

        <div>
          <label htmlFor="whatsappNumber">WhatsApp Phone Number *</label>
          <input type="tel" id="whatsappNumber" name="whatsappNumber" required placeholder="+91 98765 43210" />
        </div>

        <div>
          <label htmlFor="companyName">Company / Brand Name *</label>
          <input type="text" id="companyName" name="companyName" required placeholder="e.g., Anantha Dining Chain" />
        </div>

        <div>
          <label htmlFor="industryVertical">Industry Vertical *</label>
          <select id="industryVertical" name="industryVertical" required>
            <option value="">Select Vertical...</option>
            <option value="restaurant">Restaurants & Food Services</option>
            <option value="retail">Retail & D2C Brands</option>
            <option value="delivery">Local Delivery & Hyperlocal Fulfillment</option>
            <option value="other">Other Enterprise Vertical</option>
          </select>
        </div>

        <div>
          <label htmlFor="monthlyInteractions">Estimated Monthly Customer Interactions</label>
          <select id="monthlyInteractions" name="monthlyInteractions">
            <option value="under_10k">Under 10,000 messages/month</option>
            <option value="10k_50k">10,000 - 50,000 messages/month</option>
            <option value="50k_200k">50,000 - 2,00,000 messages/month</option>
            <option value="over_200k">Over 2,00,000 messages/month (Enterprise)</option>
          </select>
        </div>

        <div>
          <label htmlFor="operationalChallenge">Primary Operational Challenge or Goal</label>
          <textarea id="operationalChallenge" name="operationalChallenge" rows={4} placeholder="e.g., We want to eliminate Swiggy/Zomato commissions by launching direct WhatsApp ordering..."></textarea>
        </div>

        <div>
          <button type="submit">Schedule Founder Architectural Review →</button>
        </div>
      </form>
    </section>
  )
}

export function BookDemoFAQ() {
  return (
    <section id="demo-faq" aria-labelledby="demo-faq-title">
      <header>
        <h2 id="demo-faq-title">What to Expect During Your Call</h2>
        <p>Transparency regarding our consultation process and engineering evaluation.</p>
      </header>
      
      {/* FAQ Items */}
      <div>
        <details>
          <summary>Who will be on the consultation call?</summary>
          <p>You will speak directly with one of our core engineering founders or senior solutions architects. We do not employ commissioned sales SDRs.</p>
        </details>
        <details>
          <summary>Do I need to prepare any technical documentation beforehand?</summary>
          <p>No formal documentation is required. It is helpful to know roughly how many monthly customer conversations or orders you process and what tools you currently use.</p>
        </details>
        <details>
          <summary>What happens after the 30-minute consultation?</summary>
          <p>We will send you a tailored architectural proposal, an estimated ROI calculation, and a transparent implementation timeline. There is zero obligation or follow-up spam.</p>
        </details>
      </div>
      
      <footer>
        <Link to="/products">Explore Product Suite Before Call →</Link>
        <Link to="/pricing">Review Transparent Pricing →</Link>
      </footer>
    </section>
  )
}
