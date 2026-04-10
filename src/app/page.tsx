"use client";

import { useState, useEffect } from "react";

/* ───────────────────────── Data ───────────────────────── */

const navItems = [
  { label: "About", id: "about" },
  { label: "What's On", id: "menu" },
  { label: "Reviews", id: "reviews" },
  { label: "Find Us", id: "find-us" },
];

const whatsOnItems = [
  {
    title: "Breakfast",
    description:
      "Served daily from 7am. Big breakfasts, eggs your way, and homemade baked goods.",
    image: "/images/breakfast.jpg",
  },
  {
    title: "Lunch",
    description:
      "Fresh seasonal dishes, rice bowls, wraps, and hot specials using local produce.",
    image: "/images/lunch.jpg",
  },
  {
    title: "Coffee",
    description: "Proper coffee brewed with care, every single day.",
    image: "/images/coffee.jpg",
  },
  {
    title: "Homemade Sweets",
    description:
      "All cakes, slices, and sweets baked fresh in-house daily.",
    image: "/images/sweets.jpg",
  },
  {
    title: "Burger Nights",
    description:
      "Thursday, Friday & Saturday evenings. Including gluten-free buns.",
    image: "/images/burgers.jpg",
  },
  {
    title: "Dietary Friendly",
    description:
      "Gluten-free, vegan, and allergy-conscious options across the menu.",
    image: "/images/acai.jpg",
  },
];

const reviews = [
  {
    quote: "Best coffee and food in town.",
    name: "Shane",
  },
  {
    quote:
      "A small town cafe filled with beautiful charm. They actually listen to their customers.",
    name: "Alanah",
  },
  {
    quote:
      "Great aesthetic, extremely tasty food, and service with a smile. No matter how busy, always happy to see you.",
    name: "Liam",
  },
  {
    quote:
      "They\u2019re like family to us. I\u2019ve never been disappointed in all the years I\u2019ve eaten here.",
    name: "Robyn",
  },
  {
    quote:
      "Lovely relaxed atmosphere, friendly staff, indoor and outdoor seating. Just an all-round great place.",
    name: "Holly",
  },
  {
    quote:
      "The food is to die for and the owners and staff are fantastic. We wouldn\u2019t go anywhere else.",
    name: "Heather",
  },
  {
    quote:
      "Excellent welcoming service from the moment you arrive. The Canadian waffles and eggs Benedict were absolutely delicious.",
    name: "K Ball",
  },
  {
    quote:
      "Searched for gluten-free food in Beaudesert and was not disappointed. Spacious, comfortable outdoor area. We\u2019ll definitely visit again.",
    name: "Kylie",
  },
  {
    quote:
      "The service was excellent, coffee was perfect, and I had the tastiest vegan burger ever. Finished with an amazing carrot cake. Highly recommended.",
    name: "Julian",
  },
];

/* ───────────────────────── Icons ───────────────────────── */

function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="w-5 h-5 text-terracotta" viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Scroll listener for navbar */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Intersection Observer for fade-up animations */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document
      .querySelectorAll(".animate-fade-up")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = id === "hero" ? 0 : 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ════════════════════ NAVBAR ════════════════════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-cream/95 backdrop-blur-md shadow-sm"
            : "bg-gradient-to-b from-black/50 to-transparent md:bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo("hero")}
              className={`font-heading text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                scrolled || menuOpen ? "text-brown" : "text-white"
              }`}
            >
              VK Everydays
            </button>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-terracotta ${
                    scrolled ? "text-brown" : "text-white/90"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:0435113171"
                className="bg-terracotta hover:bg-terracotta-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                Call Us
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 transition-colors ${
                scrolled || menuOpen ? "text-brown" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        <div
          className={`md:hidden fixed inset-0 top-0 bg-cream z-40 flex flex-col items-center justify-center gap-8 transition-opacity duration-300 pt-16 ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="font-heading text-3xl text-brown hover:text-terracotta transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="tel:0435113171"
            className="bg-terracotta hover:bg-terracotta-dark text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all"
          >
            Call Us
          </a>
        </div>
      </nav>

      {/* ════════════════════ HERO ════════════════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
            VK Everydays
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-10 font-light max-w-xl mx-auto">
            Great food &amp; atmosphere in the heart of Beaudesert
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo("menu")}
              className="bg-terracotta hover:bg-terracotta-dark text-white px-8 py-3.5 rounded-lg text-base font-semibold transition-all duration-200 hover:scale-105 hover:shadow-xl"
            >
              See What&apos;s On
            </button>
            <button
              onClick={() => scrollTo("find-us")}
              className="bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border border-white/30 px-8 py-3.5 rounded-lg text-base font-semibold transition-all duration-200 hover:scale-105"
            >
              Find Us
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => scrollTo("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce-gentle"
          aria-label="Scroll down"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 13l5 5 5-5" />
            <path d="M7 6l5 5 5-5" />
          </svg>
        </button>
      </section>

      {/* ════════════════════ ABOUT ════════════════════ */}
      <section id="about" className="py-20 sm:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div className="animate-fade-up">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mb-6 leading-tight">
                A Beaudesert Favourite Since 2005
              </h2>
              <div className="space-y-4 text-charcoal/80 text-base sm:text-lg leading-relaxed">
                <p>
                  For nearly two decades, VK Everydays has been the place where
                  Beaudesert comes together. Whether it&apos;s your morning
                  coffee ritual, a lazy weekend brunch with the family, or a
                  midweek lunch catch-up with friends &mdash; chances are,
                  it&apos;s happened at our table.
                </p>
                <p>
                  Everything we serve is made with genuine care. Our cakes,
                  slices, and sweets are all baked fresh in-house every single
                  day &mdash; no shortcuts, no bought-in packets. We source
                  local produce wherever we can, and our menu changes with the
                  seasons because that&apos;s how good food should work.
                </p>
                <p>
                  Pull up a chair inside where it&apos;s cool, or wander out to
                  our cozy back courtyard &mdash; your four-legged mates are
                  welcome too. We&apos;re not fancy, we&apos;re not pretending
                  to be something we&apos;re not. We&apos;re just good people
                  making good food, and we reckon that&apos;s enough.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="animate-fade-up">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/about.jpg"
                  alt="Fresh lunch dishes at VK Everydays"
                  className="w-full h-[400px] sm:h-[500px] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 animate-fade-up">
            {[
              {
                label: "Homemade Daily",
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 20h18v-6a3 3 0 00-3-3H6a3 3 0 00-3 3v6z" />
                    <path d="M12 11V7M8 11V9M16 11V9" />
                    <circle cx="8" cy="7" r="1" fill="currentColor" />
                    <circle cx="12" cy="5" r="1" fill="currentColor" />
                    <circle cx="16" cy="7" r="1" fill="currentColor" />
                  </svg>
                ),
              },
              {
                label: "Pet Friendly",
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                ),
              },
              {
                label: "GF & Vegan Options",
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22c-4 0-8-3-8-9C4 5 12 2 12 2s8 3 8 11c0 6-4 9-8 9z" />
                    <path d="M12 22V10" />
                    <path d="M8 14c2-1.5 4 0 4 0" />
                    <path d="M16 14c-2-1.5-4 0-4 0" />
                  </svg>
                ),
              },
              {
                label: "Open 7 Days",
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                ),
              },
            ].map((feature) => (
              <div
                key={feature.label}
                className="bg-white rounded-xl p-5 sm:p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="text-terracotta flex justify-center mb-3">
                  {feature.icon}
                </div>
                <p className="font-semibold text-brown text-sm sm:text-base">
                  {feature.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ WHAT'S ON ════════════════════ */}
      <section id="menu" className="py-20 sm:py-28 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mb-4">
              What&apos;s On
            </h2>
            <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
              From sunrise to sunset, there&apos;s always something good
              happening at VK.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whatsOnItems.map((item) => (
              <div
                key={item.title}
                className="animate-fade-up bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="h-52 overflow-hidden bg-warm-gray">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-brown mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ REVIEWS ════════════════════ */}
      <section id="reviews" className="py-20 sm:py-28 bg-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
              What the Locals Say
            </h2>
            <p className="text-cream/60 text-lg">
              4.4 stars on TripAdvisor &mdash; loved by locals and visitors
              alike
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="animate-fade-up bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 hover:-translate-y-1 hover:bg-white/15 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-cream/90 text-base leading-relaxed mb-5 italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="text-terracotta font-semibold text-sm">
                  &mdash; {review.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ FIND US ════════════════════ */}
      <section id="find-us" className="py-20 sm:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mb-4">
              Find Us
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 animate-fade-up">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[350px] lg:h-[450px]">
              <iframe
                src="https://maps.google.com/maps?q=105+Brisbane+Street+Beaudesert+QLD+4285&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VK Everydays location"
              />
            </div>

            {/* Details */}
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-xl font-bold text-brown mb-2">
                  Address
                </h3>
                <a
                  href="https://maps.google.com/maps?q=105+Brisbane+Street+Beaudesert+QLD+4285"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-charcoal/80 hover:text-terracotta transition-colors leading-relaxed"
                >
                  105 Brisbane Street
                  <br />
                  Beaudesert QLD 4285
                </a>
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-brown mb-2">
                  Contact
                </h3>
                <div className="space-y-1">
                  <a
                    href="tel:0435113171"
                    className="block text-charcoal/80 hover:text-terracotta transition-colors"
                  >
                    0435 113 171
                  </a>
                  <a
                    href="mailto:valleykitchen@gmail.com"
                    className="block text-charcoal/80 hover:text-terracotta transition-colors"
                  >
                    valleykitchen@gmail.com
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-brown mb-3">
                  Opening Hours
                </h3>
                <table className="text-sm text-charcoal/80">
                  <tbody>
                    <tr>
                      <td className="pr-8 py-1.5 font-medium">
                        Monday &ndash; Sunday
                      </td>
                      <td className="py-1.5">7:00am &ndash; 2:30pm</td>
                    </tr>
                    <tr>
                      <td className="pr-8 py-1.5 font-medium">
                        Burger Nights (Thu&ndash;Sat)
                      </td>
                      <td className="py-1.5">5:30pm &ndash; 8:00pm</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-brown mb-3">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/vkeverydays/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-charcoal/60 hover:text-terracotta transition-colors"
                    aria-label="Facebook"
                  >
                    <FacebookIcon />
                  </a>
                  <a
                    href="https://www.instagram.com/vkeverydayscafe/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-charcoal/60 hover:text-terracotta transition-colors"
                    aria-label="Instagram"
                  >
                    <InstagramIcon />
                  </a>
                </div>
              </div>

              <a
                href="https://maps.google.com/maps/dir//105+Brisbane+Street+Beaudesert+QLD+4285"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-terracotta hover:bg-terracotta-dark text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <footer className="bg-charcoal text-cream/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h3 className="font-heading text-2xl font-bold text-cream mb-2">
                VK Everydays
              </h3>
              <p className="text-sm text-cream/60">
                Great food &amp; atmosphere in the heart of Beaudesert
              </p>
            </div>

            <div className="space-y-1 text-sm">
              <p>105 Brisbane Street, Beaudesert QLD 4285</p>
              <a
                href="tel:0435113171"
                className="block hover:text-terracotta transition-colors"
              >
                0435 113 171
              </a>
              <a
                href="mailto:valleykitchen@gmail.com"
                className="block hover:text-terracotta transition-colors"
              >
                valleykitchen@gmail.com
              </a>
            </div>

            <div>
              <div className="flex gap-4 mb-4">
                <a
                  href="https://www.facebook.com/vkeverydays/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon size={20} />
                </a>
                <a
                  href="https://www.instagram.com/vkeverydayscafe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-cream/10 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-cream/50">
            <p>&copy; 2025 VK Everydays. All rights reserved.</p>
            <p>
              Website by{" "}
              <a
                href="https://orbitlogic.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-terracotta transition-colors"
              >
                Orbit Logic
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
