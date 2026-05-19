"use client";

import {
  Menu,
  X,
  ExternalLink,
  Link,
  Mail,
  Phone,
  Linkedin,
} from "lucide-react";
import { useState } from "react";

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-accent">Yamin</div>

            {/* Desktop menu */}
            <div className="hidden md:flex gap-8">
              {["about", "work", "experience", "skills", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="capitalize text-sm font-medium hover:text-accent transition-colors"
                  >
                    {item}
                  </button>
                ),
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-4">
              {["about", "work", "experience", "skills", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="capitalize text-sm font-medium hover:text-accent transition-colors text-left"
                  >
                    {item}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-5xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
                Yamin Shwe Zin
              </h1>
              <h2 className="text-2xl md:text-3xl text-accent mb-6 font-semibold">
                Content & Social Media Marketing Officer
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Crafting engaging content and AI-driven marketing strategies
                that transform brands and drive measurable results across
                digital platforms.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => scrollToSection("work")}
                  className="px-8 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
                >
                  View My Work
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-3 border border-accent text-accent font-medium rounded-lg hover:bg-accent/10 transition-colors"
                >
                  Get In Touch
                </button>
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-accent/10 rounded-2xl blur-2xl"></div>
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2026-05-19_11-55-04-MIcmrSptMGd39OmHDz6a1PDiMDBrnD.jpg"
                  alt="Yamin Shwe Zin"
                  className="relative w-full max-w-sm rounded-2xl shadow-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I&apos;m a passionate Content & Social Media Marketing Officer
                with expertise in educational content creation, brand strategy,
                and AI-driven marketing campaigns. With a background in
                philosophy and IT, I bring a unique perspective to content
                creation and digital marketing.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                My focus is on creating meaningful connections between brands
                and audiences through strategic content, authentic storytelling,
                and data-driven insights.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:yaminshewin2003@gmail.com"
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card/40 px-4 py-3 hover:bg-accent/10 transition-colors"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/10 text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-accent">
                      Email
                    </span>
                    <span className="block text-sm font-medium text-foreground group-hover:underline underline-offset-4 truncate">
                      yaminshewin2003@gmail.com
                    </span>
                  </span>
                </a>

                <a
                  href="tel:+95983652470"
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card/40 px-4 py-3 hover:bg-accent/10 transition-colors"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/10 text-accent">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-accent">
                      Phone
                    </span>
                    <span className="block text-sm font-medium text-foreground group-hover:underline underline-offset-4 truncate">
                      +95 983652470
                    </span>
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/yamin-shwezin-168206315/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card/40 px-4 py-3 hover:bg-accent/10 transition-colors sm:col-span-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/10 text-accent">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-accent">
                      LinkedIn
                    </span>
                    <span className="block text-sm font-medium text-foreground group-hover:underline underline-offset-4 break-all">
                      linkedin.com/in/yamin-shwezin-168206315
                    </span>
                  </span>
                  <ExternalLink
                    className="ml-auto h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent transition-colors"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="https://drive.google.com/drive/folders/1aA4oiSJZewXC23VVbtI_BiVLIS76m-SD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card/40 px-4 py-3 hover:bg-accent/10 transition-colors sm:col-span-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/10 text-accent">
                    <Link className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-accent">
                      Portfolio
                    </span>
                    <span className="block text-sm font-medium text-foreground group-hover:underline underline-offset-4 break-all">
                      drive.google.com/drive/folders/1aA4oiSJZewXC23VVbtI_BiVLIS76m-SD
                    </span>
                  </span>
                  <ExternalLink
                    className="ml-auto h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-card border border-border p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 text-accent">
                  Core Competencies
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Educational Content Creation & Copywriting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Creative Strategy & Brand Voice Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>Multimedia & Calendar Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>PR & Metrics/Analytics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    <span>AI-Driven Content Creation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Featured Work
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Scholar Buffet */}
            <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src="/scholar.jpeg"
                alt="Scholar Buffet"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">Scholar Buffet</h3>
                <p className="text-accent text-sm font-medium mb-4">
                  Telegram Educational Hub
                </p>
                <p className="text-muted-foreground mb-4">
                  Built and managed a Telegram community hub for educational
                  content and scholarship opportunities.
                </p>
                <div className="space-y-2 mb-4">
                  <p className="text-sm">
                    <span className="text-accent font-medium">
                      Weekly Growth:
                    </span>{" "}
                    7.1% organic growth
                  </p>
                  <p className="text-sm">
                    <span className="text-accent font-medium">Engagement:</span>{" "}
                    35% engagement rate
                  </p>
                </div>
              </div>
            </div>

            {/* Edher Scholarship Hub */}
            <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src="/edher.jpeg"
                alt="Edher Scholarship Hub"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">
                  Edher Scholarship Hub
                </h3>
                <p className="text-accent text-sm font-medium mb-4">
                  Digital Campaign Strategy
                </p>
                <p className="text-muted-foreground mb-4">
                  Developed and executed comprehensive digital marketing
                  campaigns promoting scholarship opportunities and educational
                  initiatives.
                </p>
                <div className="space-y-2 mb-4">
                  <p className="text-sm">
                    <span className="text-accent font-medium">Role:</span>{" "}
                    Marketing Function Member
                  </p>
                </div>
              </div>
            </div>

            {/* SmartRestaurantMgnt AI */}
            <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
               <img
                src="/pos.png"
                alt="SmartRestaurantMgnt AI"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">
                  SmartRestaurantMgnt AI
                </h3>
                <p className="text-accent text-sm font-medium mb-4">
                  Go-to-Market Strategy
                </p>
                <p className="text-muted-foreground mb-4">
                  Led product marketing and go-to-market strategy for an
                  AI-powered restaurant management platform.
                </p>
                <div className="space-y-2 mb-4">
                  <p className="text-sm">
                    <span className="text-accent font-medium">Focus:</span>{" "}
                    AI-driven marketing approach
                  </p>
                </div>
              </div>
            </div>

            {/* RamadanFit */}
            <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
               <img
                src="/ramadamfit.png"
                alt="RamadanFit"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">RamadanFit</h3>
                <p className="text-accent text-sm font-medium mb-4">
                  Product Marketing
                </p>
                <p className="text-muted-foreground mb-4">
                  Developed product marketing strategy for a wellness platform
                  focused on health during Ramadan.
                </p>
                <div className="space-y-2 mb-4">
                  <p className="text-sm">
                    <span className="text-accent font-medium">Type:</span>{" "}
                    Hackathon project
                  </p>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Experience & Education
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-accent">
                Experience
              </h3>
              <div className="space-y-6">
                <div className="border-l-2 border-accent pl-6 pb-6">
                  <h4 className="text-lg font-bold mb-1">
                    Project Lead & Strategist
                  </h4>
                  <p className="text-sm text-accent mb-2">
                    Hype Think Education
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Leading marketing strategies and project execution for
                    educational initiatives.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6 pb-6">
                  <h4 className="text-lg font-bold mb-1">
                    Marketing Function Member
                  </h4>
                  <p className="text-sm text-accent mb-2">
                    AIESEC International & Edher Scholarship Hub
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Contributing to marketing campaigns and digital strategy for
                    international educational platforms.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6">
                  <h4 className="text-lg font-bold mb-1">
                    AI-Driven Product Marketing
                  </h4>
                  <p className="text-sm text-accent mb-2">
                    Personal & Hackathon Projects
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Developing innovative marketing strategies using AI tools
                    and methodologies.
                  </p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-accent">Education</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-accent pl-6 pb-6">
                  <h4 className="text-lg font-bold mb-1">
                    Bachelor in Philosophy
                  </h4>
                  <p className="text-sm text-accent mb-2">
                    West Yangon University • Third Year
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Currently pursuing degree in philosophical studies with
                    focus on critical thinking and communication.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6 pb-6">
                  <h4 className="text-lg font-bold mb-1">Diploma in IT</h4>
                  <p className="text-sm text-accent mb-2">NCC Level-4 UK</p>
                  <p className="text-muted-foreground text-sm">
                    Technical foundation in information technology and digital
                    systems.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6 pb-6">
                  <h4 className="text-lg font-bold mb-1">
                    Meta Social Media Marketing
                  </h4>
                  <p className="text-sm text-accent mb-2">
                    Coursera • April 30, 2025
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6">
                  <h4 className="text-lg font-bold mb-1">
                    Excel Certification
                  </h4>
                  <p className="text-sm text-accent mb-2">
                    Macquarie University • 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Languages Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Skills & Languages
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Languages */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-accent">Languages</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium mb-1">English</p>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Proficient
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Burmese</p>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full"
                      style={{ width: "100%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Mother Tongue
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Urdu</p>
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full"
                      style={{ width: "50%" }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Basic</p>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-accent">
                Interests & Passions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Tech Trends",
                  "Proofreading",
                  "Self-Improvement",
                  "Productivity",
                  "Entrepreneurship",
                  "AI Innovation",
                  "Marketing",
                  "Content Creation",
                ].map((interest) => (
                  <div
                    key={interest}
                    className="bg-accent/10 text-accent px-4 py-2 rounded-lg text-sm font-medium text-center hover:bg-accent/20 transition-colors"
                  >
                    {interest}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-card/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-balance">
            Let&apos;s Connect
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            I&apos;m always interested in discussing new projects, creative
            ideas, and opportunities. Feel free to reach out!
          </p>

          <div className="flex gap-6 justify-center flex-wrap mb-12">
            <a
              href="mailto:yaminshwezinsomaiyar@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              <Mail size={20} />
              Send Email
            </a>
            <a
              href="tel:+95983652470"
              className="flex items-center gap-2 px-6 py-3 border border-accent text-accent font-medium rounded-lg hover:bg-accent/10 transition-colors"
            >
              <Phone size={20} />
              Call Me
            </a>
          </div>

          <div className="border-t border-border pt-8">
            <p className="text-muted-foreground mb-6">
              Connect with me on social media
            </p>
            <div className="flex gap-6 justify-center">
              <a
                href="https://linkedin.com/in/yamin-shwezin-168206315/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-card border border-border rounded-full hover:bg-accent/20 transition-colors"
              >
                <Linkedin size={24} className="text-accent" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 Yamin Shwe Zin. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Built with modern web technologies
          </p>
        </div>
      </footer>
    </div>
  );
}
