import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { InquirySection } from './components/InquirySection';
import {
  HERO_IMAGE,
  LANDSCAPE_PROJECTS,
  NURSERY_SERVICES,
  NURSERY_STATS,
  PLANT_SPECIMENS,
  SHOWCASE_IMAGE,
  type PlantCategory,
} from './data/nurseryData';

const COLLECTION_TABS: { label: string; value: PlantCategory }[] = [
  { label: 'All Varieties', value: 'All' },
  { label: 'Indoor', value: 'Indoor' },
  { label: 'Outdoor Flowering', value: 'Outdoor Flowering' },
  { label: 'Plantations', value: 'Plantations' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PlantCategory>('All');
  const [inquiryService, setInquiryService] = useState('Indoor Plants');
  const [inquiryNote, setInquiryNote] = useState('');
  const [prefillToken, setPrefillToken] = useState(0);

  const filteredSpecimens =
    activeCategory === 'All'
      ? PLANT_SPECIMENS
      : PLANT_SPECIMENS.filter((plant) => plant.category === activeCategory);

  const scrollToInquiry = (service?: string, note?: string) => {
    if (service) setInquiryService(service);
    if (note !== undefined) setInquiryNote(note);
    if (service || note !== undefined) {
      setPrefillToken((prev) => prev + 1);
    }
    const target = document.getElementById('inquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#15231B]">
      <Navbar onInquireClick={() => scrollToInquiry()} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-[#15231B] text-[#F6F7F5]">
          <div className="relative min-h-[72vh] md:min-h-[78vh] flex items-end">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Kushwaha Nursery glasshouse surrounded by lush indoor and outdoor botanical gardens at golden hour"
              className="absolute inset-0 w-full h-full object-cover object-center"
              fallbackTitle="Kushwaha Nursery"
            />
            {/* Measured contrast scrim for WCAG AA legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101C15]/90 via-[#101C15]/45 to-[#101C15]/20"
            />

            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-16 md:py-24">
              <div className="max-w-2xl space-y-6">
                <p className="text-[13px] font-medium tracking-wide text-[#E2D6BF]">
                  Botanical Nursery · Est. 1998
                </p>
                <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.06] tracking-tight text-white">
                  Living beauty, cultivated for every ground.
                </h1>
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#E6ECE7] max-w-[56ch]">
                  Kushwaha Nursery supplies architectural indoor foliage, seasonal
                  outdoor flowering gardens, and uniform estate plantations for
                  residences, resorts, and commercial landscapes.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => scrollToInquiry()}
                    className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-[#15231B] bg-[#F6F7F5] hover:bg-white transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Send an Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#collection"
                    className="text-[14px] font-medium text-[#F6F7F5] border-b border-[#F6F7F5]/50 hover:border-white pb-0.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Collection
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quiet Proof Strip below hero media */}
          <div className="bg-[#15231B] border-t border-white/10">
            <div className="max-w-[1200px] mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {NURSERY_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="font-display text-3xl md:text-[34px] font-medium text-white tabular-nums leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[13px] text-[#C8D4CC] leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Services Section (Asymmetric Bento Grid) */}
        <section id="services" className="py-20 md:py-28 max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#DCE2DC]">
            <div className="space-y-3 max-w-xl">
              <p className="text-[13px] font-medium text-[#8C734B] tracking-wide">
                Nursery Services
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#15231B]">
                Cultivated end-to-end, from glasshouse to open soil.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.65] text-[#4A5B50] max-w-[40ch]">
              Every specimen is root-hardened in natural light and soil blends matched
              to regional climate before leaving our estate.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* 01. Indoor Botanical Curation — Featured Wide Card */}
            <article className="md:col-span-7 bg-white border border-[#DCE2DC] rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E7ECE7]">
                <ResilientImage
                  src={NURSERY_SERVICES[0].image!}
                  alt={NURSERY_SERVICES[0].imageAlt!}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  fallbackTitle={NURSERY_SERVICES[0].title}
                />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-[13px] font-medium text-[#66766C] tabular-nums">
                    {NURSERY_SERVICES[0].number} · {NURSERY_SERVICES[0].subtitle}
                  </p>
                  <h3 className="font-display text-3xl font-medium text-[#15231B]">
                    {NURSERY_SERVICES[0].title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#4A5B50]">
                    {NURSERY_SERVICES[0].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#DCE2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[13px] text-[#4A5B50]">
                    {NURSERY_SERVICES[0].highlights.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToInquiry(
                        NURSERY_SERVICES[0].inquiryServiceValue,
                        'I would like recommendations and pricing for indoor plants and planters.'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1B3B2B] hover:text-[#132B1F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 02. Outdoor Flowering Gardens */}
            <article className="md:col-span-5 bg-white border border-[#DCE2DC] rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7ECE7]">
                <ResilientImage
                  src={NURSERY_SERVICES[1].image!}
                  alt={NURSERY_SERVICES[1].imageAlt!}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  fallbackTitle={NURSERY_SERVICES[1].title}
                />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-[13px] font-medium text-[#66766C] tabular-nums">
                    {NURSERY_SERVICES[1].number} · Seasonal Blooms
                  </p>
                  <h3 className="font-display text-3xl font-medium text-[#15231B]">
                    {NURSERY_SERVICES[1].title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#4A5B50]">
                    {NURSERY_SERVICES[1].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#DCE2DC] flex items-center justify-between gap-4">
                  <p className="text-[13px] text-[#4A5B50]">
                    Terraces, lawns & borders
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToInquiry(
                        NURSERY_SERVICES[1].inquiryServiceValue,
                        'I am interested in outdoor flowering plants and seasonal garden beds.'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1B3B2B] hover:text-[#132B1F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 03. Estate & Avenue Plantations */}
            <article className="md:col-span-5 bg-white border border-[#DCE2DC] rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7ECE7]">
                <ResilientImage
                  src={NURSERY_SERVICES[2].image!}
                  alt={NURSERY_SERVICES[2].imageAlt!}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  fallbackTitle={NURSERY_SERVICES[2].title}
                />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-[13px] font-medium text-[#66766C] tabular-nums">
                    {NURSERY_SERVICES[2].number} · Bulk & Estate
                  </p>
                  <h3 className="font-display text-3xl font-medium text-[#15231B]">
                    {NURSERY_SERVICES[2].title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#4A5B50]">
                    {NURSERY_SERVICES[2].description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#DCE2DC] flex items-center justify-between gap-4">
                  <p className="text-[13px] text-[#4A5B50]">
                    Palms, avenues & orchards
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToInquiry(
                        NURSERY_SERVICES[2].inquiryServiceValue,
                        'I would like to discuss bulk supply of avenue trees, palms, or orchard saplings.'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1B3B2B] hover:text-[#132B1F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* 04. Soil Health & Seasonal Care — Editorial Typographic Surface */}
            <article className="md:col-span-7 bg-[#15231B] text-[#F6F7F5] rounded-sm p-8 md:p-12 flex flex-col justify-between gap-10">
              <div className="space-y-5">
                <p className="text-[13px] font-medium text-[#E2D6BF] tabular-nums">
                  {NURSERY_SERVICES[3].number} · {NURSERY_SERVICES[3].subtitle}
                </p>
                <h3 className="font-display text-3xl md:text-4xl font-medium text-white leading-[1.15]">
                  {NURSERY_SERVICES[3].title}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#D3DDD6] max-w-[58ch]">
                  {NURSERY_SERVICES[3].description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-t border-b border-white/15">
                {NURSERY_SERVICES[3].highlights.map((item, idx) => (
                  <div key={item} className="space-y-1">
                    <p className="text-[12px] text-[#E2D6BF] tabular-nums">
                      0{idx + 1}
                    </p>
                    <p className="text-[14px] text-white leading-snug">{item}</p>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    scrollToInquiry(
                      NURSERY_SERVICES[3].inquiryServiceValue,
                      'I would like to schedule seasonal maintenance and soil care for my garden.'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-[14px] font-medium text-[#15231B] bg-[#F6F7F5] hover:bg-white rounded-sm transition-colors cursor-pointer"
                >
                  <span>Request Maintenance Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Curated Botanical Collection (Interactive Filterable Catalog) */}
        <section
          id="collection"
          className="py-20 md:py-28 bg-white border-t border-b border-[#DCE2DC]"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCE2DC]">
              <div className="space-y-3 max-w-xl">
                <p className="text-[13px] font-medium text-[#8C734B] tracking-wide">
                  Botanical Collection
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#15231B]">
                  Signature specimens available this season.
                </h2>
              </div>

              {/* Interactive Segmented Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter plant collection by category"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF1ED] rounded-sm self-start lg:self-auto"
              >
                {COLLECTION_TABS.map((tab) => {
                  const isActive = activeCategory === tab.value;
                  return (
                    <button
                      key={tab.value}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.value)}
                      className={`px-4 py-2 text-[13px] font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#15231B] shadow-xs'
                          : 'text-[#4A5B50] hover:text-[#15231B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {filteredSpecimens.map((plant) => (
                <article
                  key={plant.id}
                  className="flex flex-col justify-between pb-6 border-b border-[#DCE2DC] gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#66766C]">
                      <span className="tabular-nums">{plant.code}</span>
                      <span>
                        {plant.category} · {plant.light}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-[26px] font-medium text-[#15231B] leading-tight">
                        {plant.name}
                      </h3>
                      <p className="text-[13px] italic text-[#4A5B50] mt-0.5">
                        {plant.botanicalName}
                      </p>
                    </div>
                    <p className="text-[14px] leading-[1.65] text-[#4A5B50]">
                      {plant.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4 text-[13px]">
                    <span className="text-[#4A5B50] tabular-nums">
                      Height: {plant.matureHeight} · {plant.careNote}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToInquiry(
                          plant.category === 'Plantations'
                            ? 'Plantations & Bulk Supply'
                            : plant.category === 'Outdoor Flowering'
                            ? 'Outdoor Flowering'
                            : 'Indoor Plants',
                          `I would like to inquire about availability and sizing for ${plant.name} (${plant.botanicalName}).`
                        )
                      }
                      className="inline-flex items-center gap-1 font-medium text-[#1B3B2B] hover:text-[#132B1F] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Landscape Projects / Proof of Impact */}
        <section id="projects" className="py-20 md:py-28 max-w-[1200px] mx-auto px-6">
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <p className="text-[13px] font-medium text-[#8C734B] tracking-wide">
                  Selected Installations
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#15231B]">
                  Natural grounds designed to mature gracefully.
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  scrollToInquiry(
                    'Landscaping & Design',
                    'I would like to schedule a site consultation for a residential or estate landscape project.'
                  )
                }
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1B3B2B] border-b border-[#1B3B2B]/40 hover:border-[#1B3B2B] pb-0.5 self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Discuss a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-sm bg-[#E7ECE7] border border-[#DCE2DC]">
              <ResilientImage
                src={SHOWCASE_IMAGE}
                alt="Completed luxury villa garden courtyard with stone terrace, tropical palms, hibiscus blooms, and reflecting pool"
                className="w-full h-full object-cover"
                fallbackTitle="Private Villa Courtyard"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
              {LANDSCAPE_PROJECTS.map((project, idx) => (
                <article
                  key={project.id}
                  className="space-y-3 pt-5 border-t border-[#DCE2DC]"
                >
                  <p className="text-[12px] text-[#66766C] tabular-nums">
                    0{idx + 1} · {project.category} · {project.location}
                  </p>
                  <h3 className="font-display text-[26px] font-medium text-[#15231B]">
                    {project.title}
                  </h3>
                  <p className="text-[13px] font-medium text-[#1B3B2B] tabular-nums">
                    {project.metric}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#4A5B50]">
                    {project.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Inquiry Form Section */}
        <InquirySection
          selectedService={inquiryService}
          prefillNote={inquiryNote}
          prefillToken={prefillToken}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#15231B] text-[#DCE2DC] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <a
              href="#top"
              className="font-display text-2xl font-medium text-white tracking-tight"
            >
              Kushwaha Nursery
            </a>
            <p className="text-[13px] text-[#A9B8AE]">
              Indoor Foliage · Outdoor Flowering · Estate Plantations
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[#C8D4CC]"
          >
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#collection" className="hover:text-white transition-colors">
              Collection
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Plantations
            </a>
            <a href="#inquiry" className="hover:text-white transition-colors">
              Inquire
            </a>
          </nav>

          <p className="text-[12px] text-[#8E9F94] tabular-nums">
            © 2026 Kushwaha Nursery
          </p>
        </div>
      </footer>
    </div>
  );
}
