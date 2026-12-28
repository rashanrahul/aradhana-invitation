import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  ArrowLeft,
  Bot,
  Cookie,
  Database,
  Eye,
  Link2,
  LockKeyhole,
  RefreshCw,
  Share2,
  ShieldCheck,
  UserCheck,
  MessageCircle,
} from 'lucide-react'
import BrandFooter from '../components/BrandFooter'

const sections = [
  {
    id: 'information',
    number: '01',
    title: 'Information We Collect',
    icon: Eye,
    items: [
      'Your name and contact number.',
      'Order details and selected invitation designs.',
      'Information you provide when contacting us.',
      'Order tracking information.',
      'Feedback and reviews you submit.',
    ],
  },
  {
    id: 'use',
    number: '02',
    title: 'How We Use Your Information',
    icon: LockKeyhole,
    items: [
      'Process and manage digital invitation orders.',
      'Contact you regarding your order.',
      'Confirm design and customization details.',
      'Provide order tracking services.',
      'Respond to customer inquiries.',
      'Improve our website and customer experience.',
    ],
  },
  {
    id: 'storage',
    number: '03',
    title: 'How We Store Your Information',
    icon: Database,
    text: 'Our website uses Supabase services to store and manage relevant customer and order information. We take reasonable steps to protect stored information, but no online system can guarantee complete security.',
  },
  {
    id: 'sharing',
    number: '04',
    title: 'Sharing of Information',
    icon: Share2,
    text: 'We do not sell your personal information. Relevant information may be shared with service providers that help operate our website, such as database and hosting providers.',
    note: 'If you contact us through WhatsApp, your communication is also subject to WhatsApp’s own privacy practices.',
  },
  {
    id: 'assistant',
    number: '05',
    title: 'AI Assistant and Support',
    icon: Bot,
    text: 'Our website may provide an automated assistant to answer common questions and guide customers.',
    note: 'Please do not share passwords, payment credentials, or sensitive personal information through the assistant.',
  },
  {
    id: 'cookies',
    number: '06',
    title: 'Cookies and Website Data',
    icon: Cookie,
    text: 'Our website or its service providers may use technical storage or similar technologies required for website functionality and service operation.',
  },
  {
    id: 'choices',
    number: '07',
    title: 'Your Privacy Choices',
    icon: UserCheck,
    text: 'You may contact us to request access to, correction of, or deletion of personal information where applicable. Certain records may need to be retained for legitimate business or legal purposes.',
  },
  {
    id: 'third-party',
    number: '08',
    title: 'Third-Party Services',
    icon: Link2,
    text: 'Our website may contain links to third-party services, including WhatsApp and YouTube. We are not responsible for the privacy practices of those external services.',
  },
  {
    id: 'changes',
    number: '09',
    title: 'Changes to This Policy',
    icon: RefreshCw,
    text: 'We may update this Privacy Policy when our services or legal requirements change. Updated versions will be published on this page.',
  },
]

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Aradhana Invitation</title>
        <meta name="description" content="Learn how Aradhana Invitation collects, uses and protects your personal information." />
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

        <section className="policy-hero">
          <div className="policy-hero-decoration" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="policy-hero-inner">
            <span className="policy-icon"><ShieldCheck size={28} /></span>
            <p className="policy-kicker">Your trust matters</p>
            <h1>Privacy Policy</h1>
            <p className="policy-summary">
              Aradhana Invitations respects your privacy and is committed to protecting the personal information you share with us.
            </p>
            <div className="policy-meta">
              <span>Last updated</span>
              <strong>28 December 2026</strong>
            </div>
          </div>
        </section>

        <div className="policy-layout">
          <aside className="policy-contents" aria-label="Privacy policy sections">
            <p>On this page</p>
            <nav>
              {sections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{section.number}</span>
                  {section.title}
                </a>
              ))}
              <a href="#contact"><span>10</span>Contact Us</a>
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
                <span>Section 10</span>
                <h2>Contact Us</h2>
                <p>For privacy-related questions or requests, contact Aradhana Invitations through WhatsApp.</p>
              </div>
              <a
                href="https://wa.me/94707937390?text=Hello%20Aradhana%20Invitation!%20I%20have%20a%20privacy%20question."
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
