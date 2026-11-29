import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Award, Building2, ChevronDown, ChevronUp, ArrowLeft, ArrowRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  preview: string;
  responsibilities: string[];
}

const professionalExperiences: ExperienceItem[] = [
  {
    id: "kindersports",
    role: "Graphic Designer (Full-Time)",
    company: "KinderSports LLP",
    location: "Pune, Maharashtra",
    duration: "October 2026 – Present",
    preview: "Sports marketing, tournament branding, print design, promotional videos and digital design support.",
    responsibilities: [
      "Designed brochures, banners, certificates, flyers and standees.",
      "Created sports marketing creatives, tournament branding, event promotions and social media campaigns.",
      "Handled video editing and promotional content creation.",
      "Prepared creative materials for government tenders and school/college partnerships.",
      "Provided website UI and digital design support.",
      "Collaborated with marketing, infrastructure, accounting, development and events teams.",
    ],
  },
  {
    id: "akshat",
    role: "Creative Technologist / Graphic Designer",
    company: "Akshat Infomedia",
    location: "Pune, Maharashtra",
    duration: "July 2026 – Present",
    preview: "Multi-brand visual communication, digital campaigns, print design and AI-assisted web experiences.",
    responsibilities: [
      "Managed visual design requirements across 12–14 active social media pages.",
      "Designed brand identities, campaigns, advertisements and promotional content.",
      "Handled print design and production-ready artwork.",
      "Designed website graphics, landing pages and responsive layouts.",
      "Worked across education, photography, beauty and wellness, F&B, animation and other industries.",
      "Supported Reliance Animation project requirements.",
      "Collaborated with clients and internal creative teams.",
      "Used Figma, Photoshop, Illustrator, AI tools, Lovable and Antigravity.",
      "Explored AI-assisted design and web development workflows.",
      "Maintained consistent visual quality across digital and print platforms.",
    ],
  },
  {
    id: "crowdera",
    role: "Graphic Design Intern",
    company: "Crowdera",
    location: "Remote",
    duration: "December 2025 – February 2026",
    preview: "Corporate marketing creatives and digital branding.",
    responsibilities: [
      "Designed corporate marketing creatives.",
      "Created social media graphics and digital branding assets.",
      "Worked remotely with the creative team.",
      "Maintained consistent visual identity across campaigns.",
    ],
  },
  {
    id: "satpute",
    role: "Graphic Designer / Photo Editor",
    company: "Satpute Digital Colour Lab",
    location: "Amravati, Maharashtra",
    duration: "May 2019 – June 2024",
    preview: "Commercial photo editing, Photoshop compositing and professional print production.",
    responsibilities: [
      "Delivered professional photo editing and advanced Photoshop compositing.",
      "Performed colour correction, retouching, background manipulation and image enhancement.",
      "Prepared print-ready artwork for visiting cards, brochures, banners, flex and marketing materials.",
      "Designed personalized photo frames, albums and greeting cards.",
      "Managed large-format printing and digital-to-physical production workflows.",
      "Handled client interactions, design revisions and production requirements.",
      "Maintained high-resolution output and print quality.",
      "Worked in a high-volume commercial environment with tight deadlines.",
    ],
  },
];

const leadership = {
  id: "leadership",
  role: "Chief Editor",
  organization: "College Magazine Committee (MCA Department)",
  location: "Nagpur University",
  duration: "January 2025 – March 2026",
  preview: "Led the visual identity, editorial layout and publication design of the annual college magazine.",
  responsibilities: [
    "Led the visual identity of the annual college magazine.",
    "Directed complete layout design and page composition.",
    "Managed typography, graphics and publication consistency.",
    "Coordinated with faculty and student contributors.",
    "Improved readability through thoughtful editorial design.",
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const ExperienceSection = () => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="experience" className="section-padding bg-secondary/50 relative overflow-hidden noise">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-foreground/[0.03] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="text-muted-foreground font-medium tracking-widest uppercase text-sm mb-3">
              Career Path
            </p>
            <h2 className="heading-lg max-w-2xl">
              Professional <span className="gradient-text">Experience</span>
            </h2>
          </div>
          <p className="body-md text-muted-foreground max-w-md">
            A journey of creating impactful designs across sports branding, digital media, commercial print production, and creative leadership.
          </p>
        </motion.div>

        {/* Horizontal Swipe Carousel */}
        <div className="relative">
          <div
            className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
            ref={emblaRef}
          >
            <div className="flex gap-4 sm:gap-6 items-start pb-2">
              {professionalExperiences.map((item) => {
                const isExpanded = !!expandedCards[item.id];
                return (
                  <div
                    key={item.id}
                    className="basis-[88%] sm:basis-[80%] md:basis-[72%] lg:basis-[68%] max-w-[720px] shrink-0"
                  >
                    <div className="modern-card glass p-6 sm:p-7 md:p-8 hover-lift flex flex-col justify-between h-full transition-all duration-300">
                      <div>
                        {/* Top row: Role & Duration */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                          <div className="space-y-1.5">
                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                              {item.role}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-muted-foreground text-xs sm:text-sm">
                              <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                                <Building2 size={14} className="text-foreground/70" />
                                {item.company}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin size={14} className="text-foreground/70" />
                                {item.location}
                              </span>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-secondary px-3 py-1.5 rounded-full shrink-0 self-start">
                            <Calendar size={13} />
                            {item.duration}
                          </span>
                        </div>

                        {/* Short Preview */}
                        <p className="font-body text-sm sm:text-[14.5px] text-muted-foreground leading-relaxed mt-2">
                          {item.preview}
                        </p>
                      </div>

                      {/* Expandable Responsibilities */}
                      <div className="mt-5 pt-4 border-t border-border/40">
                        <button
                          type="button"
                          onClick={() => toggleExpand(item.id)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-foreground hover:text-foreground/80 transition-colors py-1 cursor-pointer group/btn"
                        >
                          <span>{isExpanded ? "Show less" : "More…"}</span>
                          {isExpanded ? (
                            <ChevronUp size={15} className="transition-transform group-hover/btn:-translate-y-0.5" />
                          ) : (
                            <ChevronDown size={15} className="transition-transform group-hover/btn:translate-y-0.5" />
                          )}
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              key="content"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3.5 space-y-2">
                                <ul className="space-y-2.5">
                                  {item.responsibilities.map((responsibility, rIndex) => (
                                    <li
                                      key={rIndex}
                                      className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                                    >
                                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-foreground/50 shrink-0" />
                                      <span>{responsibility}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6 px-1">
            {/* Progress / Indicator Dots */}
            <div className="flex items-center gap-2">
              {professionalExperiences.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === i
                      ? "w-8 bg-foreground"
                      : "w-2 bg-foreground/20 hover:bg-foreground/40"
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={scrollPrev}
                disabled={!canScrollPrev}
                aria-label="Previous job"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-border/60 hover:bg-foreground hover:text-background transition-all disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowLeft size={16} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={scrollNext}
                disabled={!canScrollNext}
                aria-label="Next job"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-border/60 hover:bg-foreground hover:text-background transition-all disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Leadership Experience */}
        <motion.div
          className="mt-16 md:mt-20 max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-foreground text-background p-6 sm:p-8 md:p-9 shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-foreground/10">
            {/* Decorative accent */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-background/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-background/10 flex items-center justify-center shrink-0">
                  <Award size={22} className="text-background" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold">Leadership Experience</h3>
                  <p className="text-xs sm:text-sm text-background/60 mt-0.5">A leadership position, not professional employment</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-6 mb-4">
                <div>
                  <p className="text-base sm:text-lg font-semibold">{leadership.role}</p>
                  <p className="text-sm text-background/70">{leadership.organization}</p>
                </div>
                <div className="hidden sm:block w-px h-7 bg-background/20" />
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-background/70">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} />
                    {leadership.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={13} />
                    {leadership.duration}
                  </span>
                </div>
              </div>

              {/* Short Preview */}
              <p className="font-body text-xs sm:text-sm text-background/80 leading-relaxed">
                {leadership.preview}
              </p>

              {/* Expandable Leadership Details */}
              <div className="mt-4 pt-3.5 border-t border-background/15">
                <button
                  type="button"
                  onClick={() => toggleExpand(leadership.id)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-background hover:text-background/80 transition-colors py-1 cursor-pointer group/btn"
                >
                  <span>{expandedCards[leadership.id] ? "Show less" : "More…"}</span>
                  {expandedCards[leadership.id] ? (
                    <ChevronUp size={15} className="transition-transform group-hover/btn:-translate-y-0.5" />
                  ) : (
                    <ChevronDown size={15} className="transition-transform group-hover/btn:translate-y-0.5" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {expandedCards[leadership.id] && (
                    <motion.div
                      key="leadership-content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="grid sm:grid-cols-2 gap-2.5 pt-3">
                        {leadership.responsibilities.map((responsibility, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-background/80 leading-relaxed"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-background/40 shrink-0" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Professional Evolution */}
        <motion.div
          className="mt-20 md:mt-24 max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          <div className="mb-8 md:mb-10 text-center">
            <h3 className="font-display text-3xl font-bold text-[#111111] dark:text-foreground">Professional Evolution</h3>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 items-stretch">
            <div className="modern-card p-5 md:p-6 border-t-4 border-t-muted-foreground/30 hover:border-t-foreground transition-colors flex flex-col justify-start h-full">
              <h4 className="font-display font-bold text-lg md:text-xl text-[#111111] dark:text-foreground mb-2">2019–2024</h4>
              <p className="font-body text-[13px] md:text-sm leading-[1.5] text-[#4A4A4A] dark:text-muted-foreground">
                Graphic Design • Photo Editing • Photoshop • Print Production • Client Work
              </p>
            </div>
            
            <div className="modern-card p-5 md:p-6 border-t-4 border-t-muted-foreground/50 hover:border-t-foreground transition-colors flex flex-col justify-start h-full">
              <h4 className="font-display font-bold text-lg md:text-xl text-[#111111] dark:text-foreground mb-2">2024–2025</h4>
              <p className="font-body text-[13px] md:text-sm leading-[1.5] text-[#4A4A4A] dark:text-muted-foreground">
                Digital Design • UI/UX Learning • Figma • Web Design • Front-End Foundations
              </p>
            </div>
            
            <div className="modern-card p-5 md:p-6 border-t-4 border-t-muted-foreground/80 hover:border-t-foreground transition-colors flex flex-col justify-start h-full">
              <h4 className="font-display font-bold text-lg md:text-xl text-[#111111] dark:text-foreground mb-2">2025–Present</h4>
              <p className="font-body text-[13px] md:text-sm leading-[1.5] text-[#4A4A4A] dark:text-muted-foreground">
                UI/UX • Responsive Websites • AI-Assisted Design • AI-Assisted Web Development • Creative Technology
              </p>
            </div>
            
            <div className="modern-card p-5 md:p-6 border-t-4 border-t-foreground bg-foreground text-background flex flex-col justify-start h-full">
              <h4 className="font-display font-bold text-lg md:text-xl text-background dark:text-background mb-2">Today</h4>
              <p className="font-body text-[13px] md:text-sm leading-[1.5] text-background/80 dark:text-background/80">
                Combining <strong className="text-background font-semibold">6+ years of visual design experience</strong> with modern UI/UX, web, and AI-assisted creative workflows to build both compelling visuals and digital experiences.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
