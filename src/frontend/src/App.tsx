import { Toaster } from "@/components/ui/sonner";
import {
  BarChart2,
  CheckCircle,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AdminPanel from "./components/AdminPanel";
import { useActor } from "./hooks/useActor";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: TrendingUp,
    title: "GTM Strategy & Planning",
    description:
      "Design and execute data-driven Go-To-Market strategies that generate qualified leads and accelerate revenue growth for technology companies in the SME segment.",
  },
  {
    icon: Target,
    title: "Account-Based Marketing (ABM)",
    description:
      "Plan and run targeted ABM programs that identify high-value accounts, engage decision-makers, and deliver measurable pipeline impact.",
  },
  {
    icon: BarChart2,
    title: "Demand Generation & Digital Marketing",
    description:
      "Full-stack demand generation covering SEO, SEM, email campaigns, social media, CRM management, and marketing automation to build a consistent sales pipeline.",
  },
];

const EXPERIENCE = [
  {
    title: "Marketing Consultant",
    company: "",
    period: "Mar 2025 – Present",
    description:
      "Helping technology companies in the SME segment design and execute data-driven GTM strategies. Expertise spans ABM, digital marketing, SEO, and integrated inbound & outbound strategies. Partner with founders and leadership teams to build marketing functions, execute demand generation programs, and align marketing with measurable business outcomes.",
  },
  {
    title: "Head of Marketing",
    company: "Agira Technologies",
    period: "Aug 2024 – Feb 2025",
    description:
      "Formulated and executed a go-to-market strategy for the Middle East and APAC regions. Built and cultivated a high-performing marketing team, generating over 25 MQLs within three months through targeted campaigns. Collaborated closely with the sales team to nurture and close deals.",
  },
  {
    title: "Digital Marketing Manager",
    company: "",
    period: "Mar 2020 – Jul 2024",
    description:
      "Conceived and implemented GTM strategies across global markets including North America, DACH, APAC, and the Middle East. Led demand generation campaigns, launched a pilot ABM program for North America generating high-value leads, and managed partner & channel marketing initiatives with MISA & SAP.",
  },
  {
    title: "Marketing Head",
    company: "Yakkaspace Services Pvt. Ltd.",
    period: "Apr 2019 – Mar 2020",
    description:
      "Formulated GTM strategies to reach new market segments and expand market share. Coordinated sales and marketing teams to generate demand and increase the sales pipeline. Prepared marketing plans & budgets and devised branding, positioning and pricing strategies.",
  },
  {
    title: "Outbound Marketing Manager",
    company: "",
    period: "Apr 2016 – Jan 2018",
    description:
      "Managed a team of Data Analysts and ran outbound email campaigns using ActiveCampaign, MailChimp & HubSpot. Set up and managed CRM workflows and worked closely with the marketing team on content and email campaign design.",
  },
  {
    title: "Digital Marketing Manager",
    company: "Asahi Technologies",
    period: "Dec 2014 – Nov 2015",
    description:
      "Steered a team executing comprehensive digital marketing strategies covering SEO, SEM, email marketing, social media, and display advertising.",
  },
  {
    title: "Assistant Manager – Marketing",
    company: "",
    period: "Nov 2010 – Nov 2014",
    description:
      "Managed email marketing programs, newsletter programs, marketing database, and online & social media marketing programs for the engineering services unit.",
  },
  {
    title: "Sr. Market Research Analyst",
    company: "",
    period: "May 2006 – Oct 2010",
    description:
      "Lead generation for Business Development Team, sales support for inside and frontline sales teams in the US, market analysis, email campaign management, and competitor & industry research reports.",
  },
];

const SKILL_GROUPS = [
  {
    group: "GTM & Strategy",
    skills: [
      { name: "Go-To-Market Strategy", level: 95 },
      { name: "Account-Based Marketing", level: 92 },
      { name: "Demand Generation", level: 90 },
      { name: "Marketing Planning", level: 88 },
    ],
    tools: ["HubSpot", "ActiveCampaign", "MailChimp", "Notion"],
  },
  {
    group: "Digital Marketing",
    skills: [
      { name: "SEO / SEM", level: 88 },
      { name: "Google Ads (PPC)", level: 90 },
      { name: "Google Analytics", level: 92 },
      { name: "Google Tag Manager", level: 85 },
    ],
    tools: ["SEMrush", "Raven Tools", "Google Search Console", "WordPress"],
  },
  {
    group: "Marketing Ops",
    skills: [
      { name: "CRM Management", level: 88 },
      { name: "Email Campaigns", level: 93 },
      { name: "Lead Generation (MQL)", level: 95 },
      { name: "Marketing Automation", level: 87 },
    ],
    tools: ["HubSpot CRM", "ActiveCampaign", "MailChimp", "Tableau"],
  },
];

const CERTIFICATIONS = [
  "ABM Certification: Foundations",
  "Google Analytics (GAIQ)",
  "Google Search Ads",
  "HubSpot Inbound",
  "Google Tag Manager",
];

// ─── Animated skill bar ───────────────────────────────────────────────────────

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span
          className="text-sm font-semibold"
          style={{ color: "oklch(var(--teal))" }}
        >
          {level}%
        </span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <motion.div
          className="h-2 rounded-full"
          style={{ backgroundColor: "oklch(var(--teal))" }}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

// ─── Section wrapper with fade-in ────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Section heading ─────────────────────────────────────────────────────────

function SectionHeading({
  title,
  subtitle,
}: { title: string; subtitle?: string }) {
  return (
    <FadeIn className="text-center mb-12">
      <h2
        className="text-3xl md:text-4xl font-bold mb-3"
        style={{ color: "oklch(var(--navy))" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 max-w-xl mx-auto text-base">{subtitle}</p>
      )}
      <div
        className="mt-4 mx-auto w-14 h-1 rounded-full"
        style={{ backgroundColor: "oklch(var(--teal))" }}
      />
    </FadeIn>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  // Simple client-side routing
  if (window.location.pathname === "/admin") {
    return <AdminPanel />;
  }

  return <Portfolio />;
}

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const { actor } = useActor();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleNavClick(href: string) {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (!actor) throw new Error("Not ready");
      await actor.submitContact(
        form.name,
        form.email,
        form.subject,
        form.message,
      );
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen font-sans">
      <Toaster />

      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow duration-300 ${
          scrolled ? "shadow-nav" : ""
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ backgroundColor: "oklch(var(--navy))" }}
              >
                MK
              </div>
              <div className="hidden sm:block">
                <div
                  className="font-bold text-sm leading-tight"
                  style={{ color: "oklch(var(--navy))" }}
                >
                  Madhan Kumar
                </div>
                <div className="text-xs text-gray-500">
                  B2B Marketing Consultant
                </div>
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm text-gray-600 hover:text-teal transition-colors font-medium"
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick("#contact")}
                className="btn-teal text-sm font-semibold px-4 py-2 rounded-lg"
                data-ocid="nav.lets_talk.button"
              >
                Let's Talk
              </button>
            </nav>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-2 text-gray-600"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.menu.toggle"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left text-sm py-2 text-gray-700 font-medium"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="btn-teal block w-full text-center text-sm font-semibold px-4 py-2 rounded-lg mt-2"
            >
              Let's Talk
            </button>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-consulting.dim_1400x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "oklch(var(--navy) / 0.82)" }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span
              className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1 rounded-full border"
              style={{
                color: "oklch(var(--teal))",
                borderColor: "oklch(var(--teal) / 0.4)",
                backgroundColor: "oklch(var(--teal) / 0.1)",
              }}
            >
              Freelance B2B Marketing Consultant
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase leading-tight mb-6">
              B2B Marketing for Stuck-at-Scale Small and Medium IT Firms
            </h1>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Helping IT companies in the SME segment design and execute
              data-driven GTM strategies that generate qualified leads and
              accelerate revenue growth.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => handleNavClick("#services")}
                className="btn-teal px-6 py-3 rounded-lg font-semibold"
                data-ocid="hero.view_services.button"
              >
                View Services
              </button>
              <button
                type="button"
                onClick={() => handleNavClick("#contact")}
                className="px-6 py-3 rounded-lg font-semibold text-white border-2 border-white hover:bg-white/10 transition-colors"
                data-ocid="hero.get_in_touch.button"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── About ── */}
      <section
        id="about"
        className="py-24"
        style={{ backgroundColor: "oklch(var(--section-bg))" }}
        data-ocid="about.section"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/assets/uploads/madhan-019d2938-3830-7789-8f0b-9b2cfdb04f8b-1.png"
                  alt="Madhan Kumar - B2B Marketing Consultant"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-lg -z-10"
                style={{ backgroundColor: "oklch(var(--teal) / 0.1)" }}
              />
              <div
                className="absolute -top-4 -left-4 w-20 h-20 border-2 rounded-lg -z-10"
                style={{ borderColor: "oklch(var(--teal) / 0.3)" }}
              />
              <div
                className="absolute bottom-6 left-6 text-white px-4 py-3 rounded-lg shadow-lg"
                style={{ backgroundColor: "oklch(var(--navy))" }}
              >
                <p className="text-2xl font-extrabold">17+</p>
                <p
                  className="text-[10px] uppercase tracking-widest"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  Years of Excellence
                </p>
              </div>
            </motion.div>

            {/* Right: content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: "oklch(var(--teal))" }}
              >
                About Me
              </p>
              <h2
                className="text-2xl md:text-3xl font-extrabold uppercase tracking-widest mb-6"
                style={{ color: "oklch(var(--navy))" }}
              >
                Meet Madhan Kumar
              </h2>
              <div
                className="w-12 h-0.5 mb-8"
                style={{ backgroundColor: "oklch(var(--teal))" }}
              />
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Dynamic B2B Marketing Professional with over 17 years of
                experience developing GTM strategies and executing innovative
                marketing campaigns across global markets including North
                America, DACH, APAC, and the Middle East.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                I&apos;m a certified ABM professional and full-stack marketer
                with experience managing both inbound and outbound marketing. I
                have hands-on expertise in working with CRM systems, MAP
                platforms, and a wide range of MarTech tools. My track record
                includes driving pipeline growth, generating qualified MQLs, and
                successfully executing pilot ABM campaigns that deliver
                high-value leads.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-8">
                I partner with founders and leadership teams to build and scale
                marketing functions, design high-converting GTM strategies, and
                align marketing with measurable business outcomes.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 bg-white border border-gray-200 text-xs font-medium px-3 py-1.5 rounded"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    <CheckCircle
                      size={12}
                      style={{ color: "oklch(var(--teal))" }}
                    />
                    {cert}
                  </span>
                ))}
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Brush Script MT', cursive",
                    fontSize: "2rem",
                    color: "oklch(var(--navy))",
                  }}
                >
                  Madhan Kumar
                </p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
                  Freelance B2B Marketing Consultant
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Services"
            subtitle="Specialized marketing solutions designed to drive measurable growth for technology companies."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, i) => (
              <FadeIn key={svc.title} delay={i * 0.1}>
                <div
                  className="bg-white rounded-xl p-6 h-full border border-gray-100 hover:shadow-lg transition-shadow"
                  data-ocid={`services.item.${i + 1}`}
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: "oklch(var(--teal) / 0.1)" }}
                  >
                    <svc.icon
                      size={24}
                      style={{ color: "oklch(var(--teal))" }}
                    />
                  </div>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section
        id="experience"
        className="py-20"
        style={{ backgroundColor: "oklch(var(--section-bg))" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Professional Experience" />
          <div className="relative max-w-3xl mx-auto">
            {/* vertical line */}
            <div
              className="absolute left-4 top-0 bottom-0 w-0.5"
              style={{ backgroundColor: "oklch(var(--teal) / 0.25)" }}
            />
            <div className="space-y-8">
              {EXPERIENCE.map((exp, i) => (
                <FadeIn key={exp.title + exp.period} delay={i * 0.05}>
                  <div
                    className="flex gap-6"
                    data-ocid={`experience.item.${i + 1}`}
                  >
                    <div className="relative flex-shrink-0">
                      <div
                        className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: "oklch(var(--teal))" }}
                      >
                        {i + 1}
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-5 flex-1 shadow-xs border border-gray-100">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3
                            className="font-bold text-base"
                            style={{ color: "oklch(var(--navy))" }}
                          >
                            {exp.title}
                          </h3>
                          {exp.company && (
                            <span
                              className="text-sm font-medium"
                              style={{ color: "oklch(var(--teal))" }}
                            >
                              {exp.company}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading title="Expertise & Skills" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_GROUPS.map((group, gi) => (
              <FadeIn key={group.group} delay={gi * 0.15}>
                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-xs">
                  <h3
                    className="font-bold text-lg mb-5"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    {group.group}
                  </h3>
                  {group.skills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-2 py-1 rounded-full font-medium"
                        style={{
                          backgroundColor: "oklch(var(--teal) / 0.1)",
                          color: "oklch(var(--teal-dark))",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section
        id="contact"
        className="py-20"
        style={{ backgroundColor: "oklch(var(--navy))" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Whether you're scaling your marketing function, exploring a new
              market, or looking to build a high-converting GTM strategy — I'd
              love to hear about your challenges.
            </p>
            <div
              className="mt-4 mx-auto w-14 h-1 rounded-full"
              style={{ backgroundColor: "oklch(var(--teal))" }}
            />
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-12">
            <FadeIn>
              <h3 className="text-xl font-bold text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "madhankumar24@gmail.com",
                    href: "mailto:madhankumar24@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "+91-9840456136",
                    href: "tel:+919840456136",
                  },
                  {
                    icon: MapPin,
                    label: "Chennai, Tamil Nadu, India",
                    href: null,
                  },
                  {
                    icon: Linkedin,
                    label: "linkedin.com/in/madankumar",
                    href: "https://linkedin.com/in/madankumar",
                  },
                ].map(({ icon: Icon, label, href }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "oklch(var(--teal) / 0.15)" }}
                    >
                      <Icon size={18} style={{ color: "oklch(var(--teal))" }} />
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="text-gray-300 hover:text-white transition-colors text-sm"
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="text-gray-300 text-sm">{label}</span>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-ocid="contact.panel"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm text-gray-300 mb-1"
                      htmlFor="c-name"
                    >
                      Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 rounded-lg text-sm bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none transition-colors"
                      placeholder="Your name"
                      autoComplete="name"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm text-gray-300 mb-1"
                      htmlFor="c-email"
                    >
                      Email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full px-3 py-2.5 rounded-lg text-sm bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-sm text-gray-300 mb-1"
                    htmlFor="c-subject"
                  >
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, subject: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-lg text-sm bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none transition-colors"
                    placeholder="How can I help?"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm text-gray-300 mb-1"
                    htmlFor="c-message"
                  >
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-lg text-sm bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    data-ocid="contact.textarea"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-teal w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                  data-ocid="contact.submit_button"
                >
                  {submitting && <Loader2 size={16} className="animate-spin" />}
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-8"
        style={{ backgroundColor: "oklch(0.20 0.05 240)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                style={{ backgroundColor: "oklch(var(--teal))" }}
              >
                MK
              </div>
              <span className="text-white font-semibold text-sm">
                Madhan Kumar Consulting
              </span>
            </div>

            <p className="text-gray-400 text-xs text-center">
              © {new Date().getFullYear()} Madhan Kumar Consulting. All rights
              reserved.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Built with ❤️ using caffeine.ai
              </a>
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/in/madankumar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="/admin"
                className="text-gray-600 hover:text-gray-400 transition-colors text-[10px]"
                data-ocid="footer.admin.link"
              >
                Admin
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
