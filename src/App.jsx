import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Sparkles
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Breadcrumbs } from "./components/Breadcrumbs.jsx";
import { ContactForm, LeadForm } from "./components/ContactForm.jsx";
import { CtaBanner } from "./components/CtaBanner.jsx";
import { Footer } from "./components/Footer.jsx";
import { MetricsSection } from "./components/MetricsSection.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { SectionIntro } from "./components/SectionIntro.jsx";
import { ServiceCardGrid } from "./components/ServiceCardGrid.jsx";
import {
  caseStudies,
  heroImage,
  industryItems,
  logoUrl,
  metrics,
  pageMeta,
  servicePages,
  teamImage
} from "./data/siteData.js";

function App({ page }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.title = pageMeta[page]?.[0] || pageMeta.home[0];
  }, [page]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-ink">
      <Navbar logoUrl={logoUrl} services={servicePages} industries={industryItems} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        {page === "home" && <HomePage />}
        {page === "services" && <ServicesPage />}
        {["payer", "provider", "rcm", "support"].includes(page) && <ServiceDetailPage service={servicePages.find((item) => item.key === page)} />}
        {page === "industries" && <IndustriesPage />}
        {["industryHealthcare", "industryInsurance", "industryBilling"].includes(page) && <IndustryDetailPage industry={industryItems.find((item) => item.key === page)} />}
        {page === "about" && <AboutPage />}
        {page === "caseStudies" && <CaseStudiesPage />}
        {page === "careers" && <CareersPage />}
        {page === "contact" && <ContactPage />}
      </main>
      <Footer logoUrl={logoUrl} services={servicePages} industries={industryItems} />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <MetricsSection metrics={metrics} />
      <CaseStudyPreview />
      <CtaBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_48%,#f8fafc_100%)]">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(233,114,11,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:72px_72px]" aria-hidden="true" />
      <div className="container-page relative grid min-h-[calc(100vh-80px)] items-center gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
        <div className="reveal">
          <p className="eyebrow">Enterprise healthcare BPO for US operations</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Scale healthcare operations with accuracy, speed, and control.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            iCAN BPO supports payers, providers, insurance teams, and billing companies with governed healthcare operations teams built for measurable outcomes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary">Request Consultation <ArrowRight size={18} /></Link>
            <Link to="/services" className="btn-secondary">Explore Services</Link>
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1fr] lg:items-center">
          <LeadForm />
          <div className="overflow-hidden rounded-lg border border-white shadow-premium">
            <img src={heroImage} alt="Healthcare operations team reviewing workflows" className="h-[540px] w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="py-24">
      <div className="container-page">
        <SectionIntro eyebrow="Services" title="Structured BPO services for healthcare operations." copy="Every page is accessible from the header and footer, with service-specific routes for lead capture and SEO." />
        <div className="mt-12">
          <ServiceCardGrid services={servicePages} />
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    ["Healthcare domain expertise", "Teams trained around payer, provider, RCM, and support workflows."],
    ["Transparent governance", "SLA dashboards, QA scorecards, escalation paths, and weekly operating reviews."],
    ["Simple transition model", "Discovery, pilot, ramp, and continuous improvement without unnecessary complexity."]
  ];

  return (
    <section className="section-band py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionIntro eyebrow="Why choose us" title="Enterprise controls with a simple buying experience." copy="Built for healthcare buyers who need clarity: secure workflows, transparent KPIs, flexible ramp plans, and accountable delivery leadership." />
        <div className="grid gap-4">
          {reasons.map(([title, copy]) => (
            <article key={title} className="premium-card">
              <div className="flex gap-4">
                <span className="icon-chip"><CheckCircle2 size={22} /></span>
                <div>
                  <h3 className="text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyPreview() {
  return (
    <section className="py-24">
      <div className="container-page">
        <SectionIntro eyebrow="Case studies" title="Proof points healthcare leaders can evaluate quickly." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {caseStudies.map(([title, copy], index) => (
            <article key={title} className="premium-card">
              <p className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-sm font-extrabold text-brand-700 ring-1 ring-brand-100">0{index + 1}</p>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero title="Services Overview" copy="Healthcare BPO services organized around the workflows that drive cost, accuracy, and customer experience." crumbs={[{ label: "Services" }]} />
      <section className="py-24">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {servicePages.map((service) => <DetailedServiceCard key={service.key} service={service} />)}
        </div>
      </section>
      <OutcomesSection />
      <CtaBanner />
    </>
  );
}

function DetailedServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="premium-card">
      <span className="icon-chip"><Icon size={24} /></span>
      <h2 className="mt-5 text-2xl font-extrabold">{service.title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
      <ul className="mt-5 grid gap-3">
        {service.points.map((point) => <li key={point} className="flex gap-3 text-sm text-slate-700"><CheckCircle2 className="shrink-0 text-brand-600" size={18} />{point}</li>)}
      </ul>
      <Link to={service.path} className="btn-secondary mt-6">View Service</Link>
    </article>
  );
}

function ServiceDetailPage({ service }) {
  return (
    <>
      <PageHero title={service.title} copy={service.summary} crumbs={[{ label: "Services", to: "/services" }, { label: service.title }]} />
      <section className="py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <SectionIntro eyebrow="Capabilities" title={`What ${service.title.toLowerCase()} includes`} />
            <div className="mt-8 grid gap-4">
              {service.points.map((point) => <div key={point} className="premium-card flex gap-3"><CheckCircle2 className="text-brand-600" size={22} /><p className="font-semibold text-slate-700">{point}</p></div>)}
            </div>
          </div>
          <LeadForm title="Discuss this service" />
        </div>
      </section>
      <OutcomesSection outcomes={service.outcomes} />
      <CtaBanner />
    </>
  );
}

function IndustriesPage() {
  return (
    <>
      <PageHero title="Industries" copy="Specialized healthcare, insurance, and billing operations support for US businesses." crumbs={[{ label: "Industries" }]} image={teamImage} />
      <section className="py-24">
        <div className="container-page grid gap-5 md:grid-cols-3">
          {industryItems.map((industry) => {
            const Icon = industry.icon;
            return (
              <Link to={industry.path} className="premium-card block" key={industry.key}>
                <Icon className="text-brand-600" />
                <h2 className="mt-5 text-xl font-extrabold">{industry.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{industry.summary}</p>
                <span className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-700">View industry <ArrowRight size={16} /></span>
              </Link>
            );
          })}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

function IndustryDetailPage({ industry }) {
  const Icon = industry.icon;
  return (
    <>
      <PageHero title={industry.title} copy={industry.summary} crumbs={[{ label: "Industries", to: "/industries" }, { label: industry.title }]} image={teamImage} />
      <section className="py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.72fr]">
          <div>
            <SectionIntro eyebrow="Industry workflows" title={`BPO support for ${industry.title.toLowerCase()}`} />
            <div className="mt-8 grid gap-4">
              {industry.points.map((point) => (
                <div key={point} className="premium-card flex gap-3">
                  <Icon className="shrink-0 text-brand-600" size={22} />
                  <p className="font-semibold text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
          <LeadForm title={`Discuss ${industry.title} support`} />
        </div>
      </section>
      <OutcomesSection />
      <CtaBanner />
    </>
  );
}

function AboutPage() {
  return <><PageHero title="About iCAN BPO" copy="A healthcare BPO partner focused on operational clarity, accountable delivery, and measurable business outcomes." crumbs={[{ label: "About Us" }]} image={teamImage} /><WhyChooseUs /><CtaBanner /></>;
}

function CaseStudiesPage() {
  return <><PageHero title="Case Studies" copy="Examples of healthcare operating improvements across claims, support, and provider data." crumbs={[{ label: "Case Studies" }]} /><CaseStudyPreview /><CtaBanner /></>;
}

function CareersPage() {
  return (
    <>
      <PageHero title="Careers" copy="Join healthcare operations teams supporting payers, providers, billing companies, and members." crumbs={[{ label: "Careers" }]} />
      <section className="py-24">
        <div className="container-page grid gap-5 md:grid-cols-3">
          {["Operations", "Quality Assurance", "Customer Support"].map((role) => <article className="premium-card" key={role}><BriefcaseBusiness className="text-brand-600" /><h2 className="mt-5 text-xl font-extrabold">{role}</h2><p className="mt-3 text-sm leading-6 text-muted">Build a career in structured healthcare operations with training, QA, and growth paths.</p></article>)}
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero title="Contact iCAN BPO" copy="Request a consultation for healthcare BPO services, workflow reviews, or transition planning." crumbs={[{ label: "Contact" }]} />
      <section className="py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-4">
            {[[Mail, "Email", "hello@icanbpo.com"], [Phone, "Phone", "+1 (888) 420-ICAN"], [MapPin, "Market focus", "US healthcare operations with global delivery support"]].map(([Icon, label, value]) => <article className="premium-card flex gap-4" key={label}><span className="icon-chip"><Icon size={22} /></span><div><h2 className="font-extrabold">{label}</h2><p className="mt-1 text-sm text-muted">{value}</p></div></article>)}
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function PageHero({ title, copy, crumbs = [], image }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_54%,#f8fafc_100%)] py-20 lg:py-24">
      <div className="container-page relative grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{copy}</p>
        </div>
        {image && <img src={image} alt="" className="h-[340px] w-full rounded-lg object-cover shadow-premium" />}
      </div>
    </section>
  );
}

function OutcomesSection({ outcomes = ["Lower administrative cost", "Faster cycle times", "Higher quality and visibility", "Improved customer experience"] }) {
  return (
    <section className="section-band py-24">
      <div className="container-page">
        <SectionIntro eyebrow="Outcomes" title="Designed around measurable operating improvements." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((item) => <div className="premium-card flex gap-3" key={item}><Sparkles className="shrink-0 text-brand-600" size={20} /><p className="text-sm font-bold text-slate-700">{item}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export default App;
