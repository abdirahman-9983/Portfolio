import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Github, Globe2,
  GraduationCap, Mail, MapPin, Menu, Phone, X, ExternalLink, Download,
  Languages, Linkedin, Sparkles
} from 'lucide-react'

const content = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
    role: 'Software Engineer',
    heroLead: 'I build practical',
    heroAccent: 'digital solutions.',
    heroText: 'I am a final-year IT student and software developer focused on building useful, reliable web and mobile applications.',
    viewWork: 'Explore my work',
    contact: 'Get in touch',
    location: 'Mogadishu, Somalia',
    aboutLabel: 'A little about me',
    aboutTitle: 'Turning ideas into working software.',
    aboutText: 'I am Abdirahman Cabdullaahi Maxamed, a Software Engineer in the making at University College of Technology (UCT). I enjoy solving real problems through clean code, thoughtful design, and practical software.',
    aboutText2: 'My current focus is full-stack development, backend systems, and mobile application development. I am always learning and improving through hands-on projects.',
    education: 'Education',
    educationText: 'University College of Technology (UCT)',
    educationSub: 'Final-year student · And the graduation is 2027',
    focus: 'Current focus',
    focusText: 'Full-stack web development, backend engineering & Flutter',
    skillsLabel: 'What I work with',
    skillsTitle: 'Technologies & skills',
    skillsText: 'Tools and technologies I have worked with through learning and projects.',
    projectsLabel: 'Selected work',
    projectsTitle: 'Projects I have worked on',
    projectsText: 'A selection of software projects and ideas I have been developing.',
    tailorTitle: 'SaaS Tailor Management System',
    tailorDesc: 'A multi-tenant management platform concept for tailoring businesses, covering customer orders, tracking, staff access, and financial reporting.',
    restaurantTitle: 'Restaurant Booking System',
    restaurantDesc: 'A restaurant reservation platform concept with customer booking flows and management features.',
    pharmacyTitle: 'Pharmacy Management System',
    pharmacyDesc: 'A management system concept for medicines, customers, and sales workflows.',
    status: 'Project work',
    contactLabel: 'Let’s connect',
    contactTitle: 'Have a project or opportunity?',
    contactText: 'I am open to junior software engineering opportunities, internships, collaboration, and meaningful projects.',
    email: 'Email',
    phone: 'Phone / WhatsApp',
    footer: 'Designed and built with care.',
    cv: 'CV coming soon',
    githubNote: 'GitHub profile link can be added here',
    linkedinNote: 'LinkedIn profile link can be added here',
  },
  so: {
    nav: ['Bilow', 'Aniga', 'Xirfadaha', 'Mashaariicda', 'Xiriir'],
    role: 'Software Engineer',
    heroLead: 'Waxaan dhisaa',
    heroAccent: 'xalal dijitaal ah.',
    heroText: 'Waxaan ahay arday IT ah oo ku jira sannadkii ugu dambeeyay, isla markaana dhisa websaydho iyo mobile apps wax ku ool ah.',
    viewWork: 'Eeg shaqooyinkayga',
    contact: ' ila soo xiriir',
    location: 'Muqdisho, Soomaaliya',
    aboutLabel: 'Wax yar oo iga saabsan',
    aboutTitle: 'Fikradaha waxaan u beddelaa software shaqaynaya.',
    aboutText: 'Waxaan ahay Abdirahman Cabdullaahi Maxamed, arday Software Engineering ah oo dhigta University College of Technology (UCT). Waxaan xiiseeyaa xalinta dhibaatooyinka dhabta ah anigoo adeegsanaya coding nadiif ah iyo naqshad wanaagsan.',
    aboutText2: 'Waxaan hadda xoogga saarayaa full-stack development, backend systems, iyo samaynta mobile applications. Waxaan si joogto ah wax uga bartaa mashaariicda aan gacanta ku dhiso.',
    education: 'Waxbarasho',
    educationText: 'University College of Technology (UCT)',
    educationSub: 'Sannadka ugu dambeeya · Qalin jabinta waa 2027',
    focus: 'Waxa aan hadda diiradda saarayo',
    focusText: 'Full-stack web development, backend engineering iyo Flutter',
    skillsLabel: 'Teknoolojiyada aan isticmaalo',
    skillsTitle: 'Xirfado iyo teknoolojiyo',
    skillsText: 'Qalabka iyo teknoolojiyada aan ku soo shaqeeyay waxbarasho iyo mashaariic.',
    projectsLabel: 'Shaqooyin la xushay',
    projectsTitle: 'Mashaariic aan ka shaqeeyay',
    projectsText: 'Qaar ka mid ah mashaariicda software-ka ee aan horumarinayay.',
    tailorTitle: 'SaaS Tailor Management System',
    tailorDesc: 'Nidaam multi-tenant ah oo loogu talagalay xarumaha dharka, kuna jira maaraynta dalabaadka, tracking, shaqaalaha iyo warbixinnada maaliyadda.',
    restaurantTitle: 'Restaurant Booking System',
    restaurantDesc: 'Fikrad nidaam ballansashada maqaayadaha ah oo leh habka booking-ka macaamiisha iyo maamulka.',
    pharmacyTitle: 'Pharmacy Management System',
    pharmacyDesc: 'Fikrad nidaam lagu maareeyo daawooyinka, macaamiisha iyo iibka.',
    status: 'Mashruuc horumarineed',
    contactLabel: 'Aan wada xiriirno',
    contactTitle: 'Ma haysaa fursad ama mashruuc?',
    contactText: 'Waxaan diyaar u ahay fursadaha shaqo ee junior software engineer, internship, wada-shaqayn iyo mashaariic qiimo leh.',
    email: ' iimayl',
    phone: 'Telefoon / WhatsApp',
    footer: 'Waxaa loo naqshadeeyay laguna dhisay taxaddar.',
    cv: 'CV dhawaan',
    githubNote: 'Halkan waxaa lagu dari karaa link-ga GitHub',
    linkedinNote: 'Halkan waxaa lagu dari karaa link-ga LinkedIn',
  },
}

const skills = [
  { name: 'Java', group: 'Backend' },
  { name: 'Spring Boot', group: 'Backend' },
  { name: 'C#', group: 'Backend' },
  { name: 'ASP.NET Core', group: 'Backend' },
  { name: 'JavaScript', group: 'Frontend' },
  { name: 'React', group: 'Frontend' },
  { name: 'Tailwind CSS', group: 'Frontend' },
  { name: 'Flutter', group: 'Mobile' },
  { name: 'MySQL', group: 'Database' },
  { name: 'SQL Server', group: 'Database' },
]

const projects = [
  { key: 'tailor', titleKey: 'tailorTitle', descKey: 'tailorDesc', tags: ['React / Flutter', 'Backend', 'MySQL'], number: '01' },
  { key: 'restaurant', titleKey: 'restaurantTitle', descKey: 'restaurantDesc', tags: ['Web app', 'Booking', 'Database'], number: '02' },
  { key: 'pharmacy', titleKey: 'pharmacyTitle', descKey: 'pharmacyDesc', tags: ['ASP.NET Core', 'SQL', 'Management'], number: '03' },
]

function SectionHeading({ eyebrow, title, text }) {
  return <div className="mb-10 max-w-2xl"><p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-sky-300">{eyebrow}</p><h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>{text && <p className="mt-4 leading-7 text-slate-400">{text}</p>}</div>
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = content[lang]

  const closeMenu = () => setMenuOpen(false)
  const navIds = ['home', 'about', 'skills', 'projects', 'contact']

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-200">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="text-lg font-black tracking-tight text-white">A<span className="text-sky-400">.</span>M</a>
          <nav className="hidden items-center gap-8 md:flex">
            {t.nav.map((item, i) => <a key={item} href={`#${navIds[i]}`} className="text-sm text-slate-400 transition hover:text-sky-300">{item}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'so' : 'en')} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300" aria-label="Change language">
              <Languages size={15}/>{lang === 'en' ? 'SO' : 'EN'}
            </button>
            <button className="rounded-lg p-2 text-slate-300 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {menuOpen && <nav className="border-t border-white/5 bg-ink px-5 py-4 md:hidden">{t.nav.map((item, i) => <a onClick={closeMenu} key={item} href={`#${navIds[i]}`} className="block py-3 text-sm text-slate-300">{item}</a>)}</nav>}
      </header>

      <main>
        <section id="home" className="relative flex min-h-screen items-center pt-24">
          <div className="absolute -left-40 top-32 h-96 w-96 rounded-full bg-sky-500/10 blur-[120px]"/>
          <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]"/>
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-24">
            <div className="order-2 lg:order-1">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-2 text-xs font-medium text-sky-200"><span className="h-2 w-2 rounded-full bg-emerald-400"/> {t.role} <span className="text-slate-600">·</span> {t.location}</div>
              <p className="text-lg font-medium text-slate-300">{t.heroLead}</p>
              <h1 className="mt-2 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">Abdirahman<br/><span className="gradient-text">{t.heroAccent}</span></h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-400">{t.heroText}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-300">{t.viewWork}<ArrowUpRight size={17}/></a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-sky-300/60">{t.contact}<ArrowDown size={16}/></a>
              </div>
              <div className="mt-12 flex items-center gap-5 text-slate-500">
                <a href="mailto:guure9983@gmail.com" aria-label="Email" className="transition hover:text-sky-300"><Mail size={19}/></a>
                <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-sky-300"><Github size={19}/></a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-sky-300"><Linkedin size={19}/></a>
              </div>
            </div>
            <div className="order-1 mx-auto w-full max-w-md lg:order-2">
              <div className="portrait-frame relative mx-auto aspect-[4/5] max-w-[390px] overflow-hidden rounded-[2rem] border border-white/10 bg-panel shadow-2xl shadow-sky-950/40">
                { /* Replace public/profile.png with your preferred professional photo if needed. */ }
                <img src="/profile.png" alt="Abdirahman Cabdullaahi Maxamed" className="h-full w-full object-cover object-top"/>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/65 to-transparent p-7 pt-24">
                  <p className="text-sm font-semibold text-white">Abdirahman Cabdullaahi Maxamed</p>
                  <p className="mt-1 text-xs text-sky-200">{t.role}</p>
                </div>
              </div>
              <div className="absolute hidden -ml-8 mt-[-110px] rounded-2xl border border-white/10 bg-panel/90 p-4 shadow-xl backdrop-blur md:block"><Code2 className="text-sky-300" size={23}/><p className="mt-2 text-xs font-semibold text-white">Build · Learn · Improve</p></div>
            </div>
          </div>
        </section>

        <section id="about" className="border-y border-white/5 bg-white/[.02] py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow={t.aboutLabel} title={t.aboutTitle}/>
            <div className="grid gap-12 md:grid-cols-[1.2fr_.8fr]">
              <div className="space-y-5 text-[15px] leading-8 text-slate-400"><p>{t.aboutText}</p><p>{t.aboutText2}</p></div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-panel p-6"><div className="mb-4 flex items-center gap-3 text-sky-300"><GraduationCap/><span className="text-xs font-bold uppercase tracking-widest">{t.education}</span></div><h3 className="font-semibold text-white">{t.educationText}</h3><p className="mt-2 text-sm text-slate-400">{t.educationSub}</p></div>
                <div className="rounded-2xl border border-white/10 bg-panel p-6"><div className="mb-4 flex items-center gap-3 text-sky-300"><Sparkles/><span className="text-xs font-bold uppercase tracking-widest">{t.focus}</span></div><p className="text-sm leading-7 text-slate-300">{t.focusText}</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow={t.skillsLabel} title={t.skillsTitle} text={t.skillsText}/>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{skills.map((skill) => <div key={skill.name} className="group rounded-xl border border-white/10 bg-panel/70 p-5 transition hover:-translate-y-1 hover:border-sky-300/40"><Code2 className="mb-5 text-sky-300" size={20}/><h3 className="font-semibold text-white">{skill.name}</h3><p className="mt-1 text-xs text-slate-500">{skill.group}</p></div>)}</div>
          </div>
        </section>

        <section id="projects" className="border-y border-white/5 bg-white/[.02] py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeading eyebrow={t.projectsLabel} title={t.projectsTitle} text={t.projectsText}/>
            <div className="grid gap-5 lg:grid-cols-3">{projects.map((project) => <article key={project.key} className="group flex min-h-[310px] flex-col rounded-2xl border border-white/10 bg-panel p-7 transition hover:-translate-y-1 hover:border-sky-300/40"><div className="mb-10 flex items-center justify-between"><span className="text-sm font-bold tracking-widest text-sky-300">{project.number}</span><BriefcaseBusiness className="text-slate-500 transition group-hover:text-sky-300"/></div><h3 className="text-xl font-bold text-white">{t[project.titleKey]}</h3><p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{t[project.descKey]}</p><div className="mt-7 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-slate-400">{tag}</span>)}</div><p className="mt-6 text-xs text-slate-500">{t.status}</p></article>)}</div>
          </div>
        </section>

        <section id="contact" className="py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="overflow-hidden rounded-[2rem] border border-sky-300/15 bg-gradient-to-br from-sky-500/10 via-panel to-blue-500/10 p-8 sm:p-12 lg:p-16">
              <div className="max-w-2xl"><p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-sky-300">{t.contactLabel}</p><h2 className="text-3xl font-bold text-white sm:text-5xl">{t.contactTitle}</h2><p className="mt-5 leading-8 text-slate-400">{t.contactText}</p></div>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                <a href="mailto:guure9983@gmail.com" className="flex items-center gap-4 rounded-xl border border-white/10 bg-ink/50 p-5 transition hover:border-sky-300/40"><Mail className="text-sky-300"/><div><p className="text-xs text-slate-500">{t.email}</p><p className="mt-1 break-all text-sm font-semibold text-white">guure9983@gmail.com</p></div><ExternalLink className="ml-auto text-slate-500" size={16}/></a>
                <a href="https://wa.me/252616296145" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-white/10 bg-ink/50 p-5 transition hover:border-sky-300/40"><Phone className="text-sky-300"/><div><p className="text-xs text-slate-500">{t.phone}</p><p className="mt-1 text-sm font-semibold text-white">+252 61 629 6145</p></div><ExternalLink className="ml-auto text-slate-500" size={16}/></a>
              </div>
              <div className="mt-7 flex flex-wrap gap-5 text-sm text-slate-400"><a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sky-300"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-sky-300"><Linkedin size={17}/> LinkedIn</a><span className="inline-flex items-center gap-2"><MapPin size={17}/> {t.location}</span></div>
              <p className="mt-8 text-xs text-slate-500">{t.cv}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-xs text-slate-500 sm:flex-row lg:px-8"><p>© {new Date().getFullYear()} Abdirahman Cabdullaahi Maxamed</p><p>{t.footer}</p></div>
      </footer>
    </div>
  )
}