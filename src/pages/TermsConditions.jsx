import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  ArrowLeft,
  CheckCircle2,
  Copyright,
  CreditCard,
  ExternalLink,
  FileText,
  MessageCircle,
  Palette,
  RefreshCw,
  RotateCcw,
  Scale,
  ShoppingBag,
  Truck,
  Users,
} from 'lucide-react'
import BrandFooter from '../components/BrandFooter'

const sections = [
  {
    id: 'services',
    number: '01',
    title: 'Our Services',
    icon: Palette,
    text: 'Aradhana Invitations provides digital invitation design services, including wedding, engagement, birthday, corporate, and special event invitations. Our services are digital.',
  },
  {
    id: 'order',
    number: '02',
    title: 'Placing an Order',
    icon: ShoppingBag,
    text: 'Customers can browse available invitation designs and submit orders through our website. We may contact customers to confirm order details, customization requirements, availability, and payment arrangements. An order is confirmed only after the necessary details and arrangements have been agreed upon.',
  },
  {
    id: 'payment',
    number: '03',
    title: 'Pricing and Payments',
    icon: CreditCard,
    text: 'All displayed prices are subject to change. Aradhana Invitations does not currently provide an online payment facility through the website. Payment arrangements will be communicated directly through WhatsApp or another agreed communication method.',
  },
  {
    id: 'customization',
    number: '04',
    title: 'Customization and Customer Information',
    icon: Users,
    text: 'Customers are responsible for providing accurate information, including names, event dates, times, venue details, contact information, and other content required for the invitation. Please carefully check all information before approving the final design.',
  },
  {
    id: 'approval',
    number: '05',
    title: 'Design Approval and Revisions',
    icon: CheckCircle2,
    text: 'Revision arrangements and any additional charges will be communicated to the customer. Once the final design is approved, further changes may require additional charges.',
  },
  {
    id: 'delivery',
    number: '06',
    title: 'Delivery and Completion',
    icon: Truck,
    text: 'Digital invitation completion and delivery times may vary depending on the design, customization requirements, and workload. The expected completion time and delivery method will be communicated to the customer.',
  },
  {
    id: 'cancellation',
    number: '07',
    title: 'Cancellation and Refund Policy',
    icon: RotateCcw,
    text: 'Customers who wish to cancel an order should contact us as soon as possible. Cancellation and refund requests will be reviewed on a case-by-case basis.',
    note: 'We may consider whether design work has started, whether the invitation is complete or delivered, and work or costs already incurred. A refund is not automatically guaranteed.',
  },
  {
    id: 'copyright',
    number: '08',
    title: 'Intellectual Property',
    icon: Copyright,
    text: 'Original invitation designs, graphics, branding, and other materials created by Aradhana Invitations are protected by applicable intellectual property laws unless otherwise agreed. Customers must not copy, resell, or redistribute our original designs without permission.',
    note: 'Customers are responsible for ensuring they have permission to use photographs, logos, music, or other materials they provide.',
  },
  {
    id: 'responsibilities',
    number: '09',
    title: 'Customer Responsibilities',
    icon: Scale,
    items: [
      'Provide accurate order information.',
      'Use the website responsibly.',
      'Avoid submitting unlawful or infringing content.',
      'Review invitation details before final approval.',
      'Communicate respectfully with our team.',
    ],
  },
  {
    id: 'third-party',
    number: '10',
    title: 'Third-Party Services',
    icon: ExternalLink,
    text: 'Our website may use or link to third-party services such as Supabase, WhatsApp, YouTube, and website hosting providers. These services may have their own terms and conditions.',
  },
  {
    id: 'changes',
    number: '11',
    title: 'Changes to These Terms',
    icon: RefreshCw,
    text: 'We may update these Terms & Conditions when our services or business requirements change. Updated terms will be published on this page.',
  },
]

export default function TermsConditions() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | Aradhana Invitation</title>
        <meta name="description" content="Read the terms and conditions for ordering digital invitations from Aradhana Invitation." />
      </Helmet>

      <main className="policy-page">
        <header className="policy-topbar">
          <Link to="/" className="policy-back">
            <ArrowLeft size={17} />
            <span>Back to Home</span>
          </Link>
          <Link to="/" className="policy-brand" aria-label="Aradhana Invitation home">
            <img src="/logo.svg" alt="Aradhana Invitation" />
          </Link>
          <div className="policy-topbar-spacer" />
        </header>

        <section className="policy-hero policy-hero-terms">
          <div className="policy-hero-decoration" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="policy-hero-inner">
            <span className="policy-icon"><FileText size={28} /></span>
            <p className="policy-kicker">Clear, simple and fair</p>
            <h1>Terms &amp; Conditions</h1>
            <p className="policy-summary">
              By accessing our website or using our services, you agree to the terms that help every celebration run smoothly.
            </p>
            <div className="policy-meta">
              <span>Last updated</span>
              <strong>28 December 2026</strong>
            </div>
          </div>
        </section>

        <div className="policy-layout">
          <aside className="policy-contents" aria-label="Terms and conditions sections">
            <p>On this page</p>
            <nav>
              {sections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{section.number}</span>
                  {section.title}
                </a>
              ))}
              <a href="#contact"><span>12</span>Contact Us</a>
            </nav>
          </aside>

          <div className="policy-content">
            {sections.map(({ id, number, title, icon: Icon, text, items, note }) => (
              <section className="policy-section" id={id} key={id}>
                <div className="policy-section-heading">
                  <span className="policy-section-icon"><Icon size={21} /></span>
                  <div>
                    <span>Section {number}</span>
                    <h2>{title}</h2>
                  </div>
                </div>
                {text && <p className="policy-section-text">{text}</p>}
                {items && (
                  <ul className="policy-list">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {note && <p className="policy-note">{note}</p>}
              </section>
            ))}

            <section className="policy-contact-card" id="contact">
              <span className="policy-contact-icon"><MessageCircle size={24} /></span>
              <div>
                <span>Section 12</span>
                <h2>Contact Us</h2>
                <p>If you have questions about these Terms &amp; Conditions, contact Aradhana Invitations through WhatsApp.</p>
              </div>
              <a
                href="https://wa.me/94707937390?text=Hello%20Aradhana%20Invitation!%20I%20have%20a%20question%20about%20your%20terms."
                target="_blank"
                rel="noopener noreferrer"
              >
                +94 70 793 7390
              </a>
            </section>
          </div>
        </div>
      </main>
      <BrandFooter />
    </>
  )
}
