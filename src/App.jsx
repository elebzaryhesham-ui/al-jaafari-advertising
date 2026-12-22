import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpLeft,
  Menu,
  X,
  Phone,
  MapPin,
  ChevronLeft,
} from 'lucide-react'
import './App.css'

const services = [
  {
    number: '01',
    title: 'الحروف البارزة المضيئة',
    en: 'Illuminated 3D Signage',
    text: 'واجهات تجارية وحروف بارزة بتقنيات إضاءة دقيقة، مصممة لتحافظ على وضوح حضور علامتك ليلًا ونهارًا.',
    image:
      '/signage.svg',
  },
  {
    number: '02',
    title: 'المطبوعات التجارية',
    en: 'Corporate Printing',
    text: 'كروت شخصية، فولدرات، بروشورات ومواد تعريفية بتشطيبات فاخرة تعكس مستوى مؤسستك.',
    image:
      '/print.svg',
  },
  {
    number: '03',
    title: 'طباعة UV',
    en: 'UV Printing',
    text: 'طباعة عالية الدقة على مجموعة واسعة من الخامات، بألوان ثابتة وتشطيب مقاوم للاستخدام اليومي.',
    image:
      '/print.svg',
  },
  {
    number: '04',
    title: 'قص الليزر والأكريلك',
    en: 'Laser & Acrylic',
    text: 'تصنيع وتشكيل الأكريلك والمواد المخصصة بدقة ليزر وتشطيبات نظيفة تناسب الديكور واللوحات الإعلانية.',
    image:
      '/acrylic.svg',
  },
  {
    number: '05',
    title: 'الهدايا والملابس الدعائية',
    en: 'Promotional & Apparel',
    text: 'حلول قابلة للطباعة للهدايا والزي الموحد والمواد الدعائية التي تحمل هوية علامتك بثبات وجودة.',
    image:
      '/promo.svg',
  },
  {
    number: '06',
    title: 'المعارض والفعاليات',
    en: 'Events & Exhibitions',
    text: 'تصميم وتنفيذ الأجنحة والديكورات المؤقتة وتجهيزات الفعاليات من الفكرة إلى التركيب النهائي.',
    image:
      '/event.svg',
  },
  {
    number: '07',
    title: 'الهوية والعلامات التجارية',
    en: 'Brand Identity',
    text: 'أنظمة بصرية متكاملة ومواد توعوية تعكس شخصية العلامة وتبني حضورًا متسقًا عبر جميع نقاط التواصل.',
    image:
      '/print.svg',
  },
  {
    number: '08',
    title: 'تغليف وترويس المركبات',
    en: 'Vehicle Branding',
    text: 'تصميم وتطبيق تغليف المركبات بخامات محسوبة ومساحة طباعة واضحة تبقي الرسالة مميزة أثناء الحركة.',
    image:
      '/promo.svg',
  },
]

const work = [
  {
    title: 'هوية بصرية متكاملة',
    category: 'مطبوعات · براندينج',
    image: '/print.svg',
  },
  {
    title: 'واجهة تجارية مضيئة',
    category: 'حروف بارزة · تركيب',
    image: '/signage.svg',
  },
  {
    title: 'جناح فعالية',
    category: 'معارض · تنفيذ',
    image: '/event.svg',
  },
]

function BrandMark({ light = false }) {
  return (
    <div className={`brand-mark ${light ? 'brand-mark--light' : ''}`} aria-label="الجعفري للدعاية والإعلان">
      <div className="brand-ar">الجعفري</div>
      <div className="brand-en">ADVERTISING</div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <main dir="rtl">
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <button className="brand-button" onClick={() => scrollTo('#top')} aria-label="العودة للرئيسية">
          <BrandMark />
        </button>
        <nav className="nav" aria-label="التنقل الرئيسي">
          <button onClick={() => scrollTo('#work')}>أعمالنا</button>
          <button onClick={() => scrollTo('#services')}>الخدمات</button>
          <button onClick={() => scrollTo('#process')}>منهجية العمل</button>
          <button onClick={() => scrollTo('#contact')}>تواصل معنا</button>
        </nav>
        <button className="header-cta" onClick={() => scrollTo('#contact')}>
          اطلب عرض سعر
          <ArrowUpLeft size={18} strokeWidth={1.8} />
        </button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="القائمة">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => scrollTo('#work')}>أعمالنا</button>
          <button onClick={() => scrollTo('#services')}>الخدمات</button>
          <button onClick={() => scrollTo('#process')}>منهجية العمل</button>
          <button onClick={() => scrollTo('#contact')}>تواصل معنا</button>
        </div>
      )}

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> وكالة إبداع وتنفيذ — الأحساء</div>
          <h1>
            نصنع حضورَ
            <br />
            علامتك <em>التجارية.</em>
          </h1>
          <p>
            من الحروف البارزة المضيئة إلى الطباعة والتجهيزات الإعلانية — نحول أفكارك إلى تنفيذ يلفت الانتباه.
          </p>
          <div className="hero-actions">
            <button className="btn btn--primary" onClick={() => scrollTo('#services')}>
              استكشف خدماتنا
              <ArrowLeft size={19} />
            </button>
            <button className="btn btn--text" onClick={() => scrollTo('#work')}>
              شاهد أعمالنا
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>

        <div className="hero-art" aria-label="تصميم تنفيذ إعلاني فاخر">
          <div className="hero-image">
            <img
              src="/signage.svg"
              alt="واجهة متجر بتصميم إعلاني حديث"
            />
          </div>
          <div className="hero-card">
            <span>ننفذ من</span>
            <strong>الفكرة</strong>
            <i />
            <strong>إلى الواقع</strong>
          </div>
          <div className="hero-index">24° — AHSA</div>
        </div>
      </section>

      <section className="ticker" aria-label="مجالات تخصصنا">
        <div className="ticker-track">
          <span>الحروف البارزة</span><b>•</b>
          <span>المطبوعات</span><b>•</b>
          <span>طباعة UV</span><b>•</b>
          <span>الأكريلك</span><b>•</b>
          <span>الفعاليات والمعارض</span><b>•</b>
          <span>تغليف المركبات</span><b>•</b>
          <span>الحروف البارزة</span><b>•</b>
          <span>المطبوعات</span><b>•</b>
        </div>
      </section>

      <section className="statement">
        <div className="statement-label">منذ البداية حتى التركيب</div>
        <h2>
          نربط <span>الهوية الإبداعية</span>
          <br />
          بجودة تنفيذ تستحق علامتك.
        </h2>
        <p>
          فريقنا يجمع بين التصميم والإنتاج والتركيب تحت سقف واحد، لضمان أن تصل التفاصيل كما رُسمت — وبجودة تفتخر بها.
        </p>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <div>
            <span className="kicker">مجال عملنا</span>
            <h2>خدمات مصممة<br />للظهور.</h2>
          </div>
          <p>حلول إعلانية وطباعة وتنفيذ متكاملة، من القطعة الصغيرة إلى واجهة المكان.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-image">
                <img src={service.image} alt={service.title} />
                <span>{service.number}</span>
              </div>
              <div className="service-info">
                <div className="service-title">
                  <h3>{service.title}</h3>
                  <small>{service.en}</small>
                </div>
                <p>{service.text}</p>
                <button aria-label={`عرض تفاصيل ${service.title}`}>
                  <ArrowUpLeft size={20} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-heading">
          <div>
            <span className="kicker kicker--light">مختارات مختارة</span>
            <h2>من واقع التنفيذ.</h2>
          </div>
          <button onClick={() => scrollTo('#contact')}>
            ابدأ مشروعك
            <ArrowUpLeft size={18} />
          </button>
        </div>
        <div className="work-grid">
          {work.map((item, index) => (
            <article className={`project project--${index + 1}`} key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="project-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process" id="process">
        <div className="process-heading">
          <span className="kicker">كيف نعمل</span>
          <h2>من فكرة واضحة<br />إلى حضور كامل.</h2>
        </div>
        <div className="process-steps">
          {[
            ['01', 'نفهم المطلوب', 'نحدد الهدف والجمهور والموقع والنتيجة التي ينبغي أن تحققها العلامة.'],
            ['02', 'نصمم ونقترح', 'نطور الاتجاه الإبداعي ونختار الخامات والتقنيات المناسبة للميزانية.'],
            ['03', 'ننتج وننفذ', 'نبدأ التصنيع أو الطباعة بدقة، مع متابعة دقيقة للتفاصيل والمواعيد.'],
            ['04', 'نركب ونستلم', 'نصل إلى الموقع وننفذ التركيب ونراجع النتيجة النهائية معك.'],
          ].map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="quote" id="contact">
        <div className="quote-copy">
          <BrandMark light />
          <span className="kicker kicker--light">مشروعك القادم</span>
          <h2>لنصنع شيئًا<br /><em>يُرى ويُذكر.</em></h2>
          <div className="contact-details">
            <a href="tel:+966000000000"><Phone size={17} /> اتصل بنا</a>
            <span><MapPin size={17} /> الأحساء، المنطقة الشرقية</span>
          </div>
        </div>
        <form className="quote-form" onSubmit={(event) => event.preventDefault()}>
          <div className="form-row">
            <label>
              الاسم
              <input type="text" placeholder="اسمك الكريم" />
            </label>
            <label>
              رقم الجوال
              <input type="tel" placeholder="05XXXXXXXX" />
            </label>
          </div>
          <label>
            نوع المشروع
            <select defaultValue="">
              <option value="" disabled>اختر الخدمة المطلوبة</option>
              <option>الحروف البارزة المضيئة</option>
              <option>المطبوعات التجارية</option>
              <option>طباعة UV</option>
              <option>قص الليزر والأكريلك</option>
              <option>المعروضات والفعاليات</option>
            </select>
          </label>
          <label>
            تفاصيل المشروع
            <textarea placeholder="أخبرنا عن فكرتك أو متطلبات التنفيذ" rows="4" />
          </label>
          <button type="submit" className="btn btn--primary">
            إرسال الطلب
            <ArrowUpLeft size={19} />
          </button>
        </form>
      </section>

      <footer>
        <BrandMark light />
        <p>وكالة إبداعية وإنتاج إعلاني في الأحساء.</p>
        <div className="footer-links">
          <a href="#top">الرئيسية</a>
          <a href="#services">الخدمات</a>
          <a href="#work">الأعمال</a>
        </div>
        <div className="social">
          <a href="#" aria-label="Instagram">ig</a>
          <a href="#" aria-label="LinkedIn">in</a>
        </div>
        <small>© 2026 الجعفري للدعاية والإعلان</small>
      </footer>
    </main>
  )
}

export default App
