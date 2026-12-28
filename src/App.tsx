import { useMemo, useState } from 'react'

const WHATSAPP = '2349074196137'
const PHONE_1 = '09074196137'
const PHONE_2 = '08146910321'
const EMAIL = 'Malihomesandinteriors@gmail.com'

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

type Category = 'All' | 'Living' | 'Bedroom' | 'Dining'

const gallery: { src: string; title: string; category: Exclude<Category, 'All'> }[] = [
  { src: img('photo-1618221195710-dd6b41faaea6'), title: 'Luxury living room', category: 'Living' },
  { src: img('photo-1616594039964-ae9021a400a0'), title: 'Calm master bedroom', category: 'Bedroom' },
  { src: img('photo-1617806118233-18e1de247200'), title: 'Elegant dining space', category: 'Dining' },
  { src: img('photo-1600210492486-724fe5c67fb0'), title: 'Modern lounge styling', category: 'Living' },
  { src: img('photo-1600607687939-ce8a6c25118c'), title: 'Open plan interior', category: 'Living' },
  { src: img('photo-1616486338812-3dadae4b4ace'), title: 'Warm bedroom retreat', category: 'Bedroom' },
]

const services = [
  {
    title: 'Personalized Spaces',
    text: 'Rooms designed around how you live, your taste, and the feeling you want to come home to.',
  },
  {
    title: 'Luxury Finishes',
    text: 'Elegant materials, gold accents, statement lighting, and details that lift the whole space.',
  },
  {
    title: 'Space Planning',
    text: 'Smart layouts that make every corner useful, comfortable, and easy to move through.',
  },
  {
    title: 'Expert Guidance',
    text: 'Clear advice from first consultation to final styling, so every choice works together.',
  },
]

const steps = [
  { title: 'Book your consultation', text: 'Send your details through the form below or message us on WhatsApp.' },
  { title: 'Select your preferred time', text: 'Choose a date and time that works for you.' },
  { title: 'Discuss your vision', text: 'Tell us about your space, your style, and the home you are dreaming of.' },
  { title: 'We design and style', text: 'We turn your vision into a calm, elegant space, where luxury meets functionality.' },
]

const faqs = [
  {
    q: 'How do I book a consultation?',
    a: 'Fill the booking form on this page or send a WhatsApp message to 09074196137. We will confirm your preferred time with you.',
  },
  {
    q: 'Which areas in Abuja do you serve?',
    a: 'We are based in Abuja, Nigeria. Send your location in the form and we will confirm coverage for your area.',
  },
  {
    q: 'Can you work with my existing furniture?',
    a: 'Yes. During your consultation we can discuss what to keep, what to refresh, and what new pieces will complete the space.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the size of the space and the finishes you choose. We will give you a clear timeline after your consultation.',
  },
  {
    q: 'Do you offer luxury finishes only, or full home design too?',
    a: 'Both. From a single room refresh with luxury finishes to full home personalized design, we tailor the work to your vision.',
  },
]

export default function App() {
  const [category, setCategory] = useState<Category>('All')
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [reveal, setReveal] = useState(55)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    space: 'Living room',
    budget: '',
    datetime: '',
    message: '',
  })

  const shown = useMemo(
    () => gallery.filter((g) => category === 'All' || g.category === category),
    [category],
  )

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const lines = [
      'Hello Mali Homes and Interiors, I would like to book an interior design consultation.',
      '',
      `Name: ${form.name}`,
      `Phone / WhatsApp: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.location && `Location in Abuja: ${form.location}`,
      `Type of space: ${form.space}`,
      form.budget && `Budget range: ${form.budget}`,
      form.datetime && `Preferred date and time: ${form.datetime.replace('T', ' ')}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean)
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
    )
  }

  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark">M</span>
          <span>
            MALI HOMES
            <small>AND INTERIORS</small>
          </span>
        </a>
        <nav>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-gold btn-small" href="#book">
          Book a Consultation
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <img src={img('photo-1618221195710-dd6b41faaea6', 2000)} alt="Luxury living room by Mali Homes and Interiors" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">Mali Homes and Interiors, Abuja</p>
            <h1>Unlock the home of your dreams</h1>
            <p className="hero-sub">
              Personalized luxury spaces in Abuja, where luxury meets functionality.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#book">Book a Consultation</a>
              <a className="btn btn-ghost" href="#portfolio">View Our Work</a>
            </div>
          </div>
        </section>

        
        <section className="stats" aria-label="Mali Homes at a glance">
          <div className="stat"><strong>Abuja</strong><span>Interior design studio, Nigeria</span></div>
          <div className="stat"><strong>4</strong><span>Signature services, planning to styling</span></div>
          <div className="stat"><strong>Luxury</strong><span>Meets functionality, in every room</span></div>
          <div className="stat"><strong>1</strong><span>Consultation to unlock your dream home</span></div>
        </section>

        <section className="section about">
          <p className="eyebrow dark">About the studio</p>
          <h2>Luxury that works for everyday living</h2>
          <p>
            Mali Homes and Interiors is an Abuja interior design studio creating luxury spaces
            that still work for everyday living. We help homeowners unlock the home of their
            dreams through personalized spaces, luxury finishes, smart space planning, and
            expert guidance from first consultation to final styling.
          </p>
          <p>
            After our old Instagram page was deactivated, we are rebuilding on our new official
            page, @malihomes_and_interiors. This website is our permanent home online, where
            clients can see our style, trust our work, and book a consultation in one place.
          </p>
        </section>

        
        <section className="section" id="cases">
          <p className="eyebrow dark">Selected work</p>
          <h2>Proof beats promises</h2>
          <p className="muted">Sample design concepts showing how Mali Homes project stories will be presented. Real project photos and details will replace these with the owner.</p>
          <div className="cases">
            <article className="case">
              <img src={img('photo-1618221195710-dd6b41faaea6')} alt="Sample luxury living room concept" loading="lazy" />
              <div className="case-body"><p className="case-meta">Sample concept · Living room · Abuja</p>
                <h3>The Serene Abuja Living Room</h3>
                <p>A calm, elegant space for family and guests, neutral sofas, gold accents, statement lighting, and artwork layered to feel warm, never cold.</p>
                <a className="btn btn-gold btn-small" href="#book">Start a space like this</a></div>
            </article>
            <article className="case">
              <img src={img('photo-1616594039964-ae9021a400a0')} alt="Sample luxury bedroom concept" loading="lazy" />
              <div className="case-body"><p className="case-meta">Sample concept · Master bedroom · Abuja</p>
                <h3>The Gold Accent Master Suite</h3>
                <p>A private retreat designed for rest, soft textures, ambient light, and luxury finishes that make every evening feel like a hotel, only more personal.</p>
                <a className="btn btn-gold btn-small" href="#book">Book a consultation</a></div>
            </article>
          </div>

          <h2 style={{ marginTop: '3rem' }}>Drag to see the transformation</h2>
          <p className="muted">Sample before and after concept. Drag the slider.</p>
          <div className="ba">
            <img className="before" src={img('photo-1600210492486-724fe5c67fb0', 1800)} alt="Before, plain room sample" />
            <div className="after-wrap" style={{ width: `${reveal}%` }}>
              <img src={img('photo-1600210492486-724fe5c67fb0', 1800)} alt="After, styled luxury room sample" />
            </div>
            <span className="ba-label" style={{ left: '1rem' }}>AFTER</span>
            <span className="ba-label" style={{ right: '1rem' }}>BEFORE</span>
            <input type="range" min="0" max="100" value={reveal} onChange={(e) => setReveal(Number(e.target.value))} aria-label="Before and after slider" />
          </div>
        </section>

        <section className="section">
          <div className="quote-band">
            <p className="eyebrow">Client stories</p>
            <h2>Your space could be next</h2>
            <p>Real client words will live here. Mali Homes, send us your favourite client feedback and project photos, and this section becomes your strongest proof.</p>
            <a className="btn btn-gold" href="#book">Book your consultation</a>
          </div>
        </section>

        <section className="section" id="services">
          <p className="eyebrow dark">What we do</p>
          <h2>Our services</h2>
          <div className="cards">
            {services.map((s, i) => (
              <article className="card" key={s.title}>
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section portfolio" id="portfolio">
          <p className="eyebrow dark">Portfolio</p>
          <h2>Spaces with calm, elegance, and function</h2>
          <p className="muted">
            Sample project gallery. Real project photos will be added by the owner.
          </p>
          <div className="filters">
            {(['All', 'Living', 'Bedroom', 'Dining'] as Category[]).map((c) => (
              <button
                key={c}
                className={category === c ? 'filter active' : 'filter'}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="gallery">
            {shown.map((g) => (
              <button className="tile" key={g.src} onClick={() => setLightbox(g.src)}>
                <img src={g.src} alt={g.title} loading="lazy" />
                <span>{g.title}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section" id="process">
          <p className="eyebrow dark">How it works</p>
          <h2>Book in a few simple steps</h2>
          <div className="steps">
            {steps.map((s, i) => (
              <article className="step" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section booking" id="book">
          <div className="booking-copy">
            <p className="eyebrow dark">Consultation</p>
            <h2>Book your interior design consultation</h2>
            <p>
              Tell us about your space and your vision. When you submit, your details open in
              WhatsApp to {PHONE_1}, ready to send. Prefer email? Write to{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </div>
          <form className="form" onSubmit={submit}>
            <label>
              Your name
              <input required value={form.name} onChange={set('name')} placeholder="Full name" />
            </label>
            <label>
              Phone / WhatsApp
              <input required value={form.phone} onChange={set('phone')} placeholder="0800 000 0000" />
            </label>
            <label>
              Email (optional)
              <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            </label>
            <label>
              Location in Abuja
              <input value={form.location} onChange={set('location')} placeholder="e.g. Gwarinpa, Wuse, Lekki" />
            </label>
            <label>
              Type of space
              <select value={form.space} onChange={set('space')}>
                <option>Living room</option>
                <option>Bedroom</option>
                <option>Full home</option>
                <option>Office</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Budget range (optional)
              <input value={form.budget} onChange={set('budget')} placeholder="Your budget range" />
            </label>
            <label>
              Preferred date and time
              <input type="datetime-local" value={form.datetime} onChange={set('datetime')} />
            </label>
            <label className="full">
              Message
              <textarea
                rows={4}
                value={form.message}
                onChange={set('message')}
                placeholder="Tell us about your space and the look you love"
              />
            </label>
            <button className="btn btn-gold full" type="submit">
              Send booking on WhatsApp
            </button>
          </form>
        </section>

        <section className="section faq">
          <p className="eyebrow dark">Questions</p>
          <h2>Frequently asked questions</h2>
          {faqs.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {f.q}
                <span>{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <p>{f.a}</p>}
            </div>
          ))}
        </section>

        <section className="section contact" id="contact">
          <p className="eyebrow dark">Contact</p>
          <h2>Let us design your space</h2>
          <p>Abuja, Nigeria</p>
          <p>
            Phone / WhatsApp: <a href={`tel:+234${PHONE_1.slice(1)}`}>{PHONE_1}</a> ·{' '}
            <a href={`tel:+234${PHONE_2.slice(1)}`}>{PHONE_2}</a>
          </p>
          <p>
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>Instagram: @malihomes_and_interiors</p>
          <a
            className="btn btn-gold"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              'Hello Mali Homes and Interiors, I would like to book an interior design consultation.',
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </section>
      </main>

      <footer>
        <p className="footer-brand">MALI HOMES AND INTERIORS</p>
        <p>Where luxury meets functionality.</p>
        <p className="sample-note">
          Free sample concept prepared by Yomi Quadri, WhatsApp 09128157035. Not the official
          website yet.
        </p>
      </footer>

      <a
        className="float-wa"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        WhatsApp
      </a>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Interior project" />
          <button aria-label="Close">×</button>
        </div>
      )}
    </div>
  )
}
