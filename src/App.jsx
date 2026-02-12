import React, { useEffect, useMemo, useState } from "react";

function getLogoCandidates() {
  return [
    "./assets/wfi-web-logo.png",
    "./assets/bajaj-finserv-insurance-logo.png",
    "./assets/logo.png"
  ];
}


function preloadFirstAvailable(urls) {

  return new Promise((resolve) => {

    let settled = false;

    const tryNext = (i) => {

      if (i >= urls.length) {

        if (!settled) resolve(null);

        return;

      }

      const url = urls[i];

      const img = new Image();

      img.onload = () => {

        if (!settled) {

          settled = true;

          resolve(url);

        }

      };

      img.onerror = () => tryNext(i + 1);

      img.src = url;

    };

    tryNext(0);

  });

}


async function runDevSelfTests() {

  const onBrowser = typeof window !== "undefined";

  const isLocalhost = onBrowser && (

    window.location.hostname === "localhost" ||

    window.location.hostname === "127.0.0.1" ||

    window.location.hostname === "[::1]"

  );

  if (!isLocalhost) return; 



  try {

    const list = getLogoCandidates();

    const ok = Array.isArray(list) && list.length >= 2 && list.every((s) => typeof s === "string");

    

    console.log("[LogoSelfTest] candidates valid:", ok, list);


    const nullResult = await preloadFirstAvailable([]);

    console.log("[LogoSelfTest] preload empty list returns null:", nullResult === null);

  } catch (e) {

    console.warn("[LogoSelfTest] failed to run:", e);

  }

}

runDevSelfTests();


function InlineBrand({ className = "h-9" }) {

  return (

    <div className={className} aria-label="Bajaj Finserv Insurance" role="img">

      <div className="flex items-center gap-3">

        <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">

          <path d="M32 4c8.5 5 18 5 26 0v26c0 12.2-7.6 23.4-19.1 27.6L32 60l-6.9-2.4C13.6 53.4 6 42.2 6 30V4c8 5 17.5 5 26 0z" fill="none" stroke="#C8693A" strokeWidth="4" strokeLinejoin="round"/>

          <path d="M20 33l6.5 6.8L44 26" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>

        </svg>

        <div className="leading-tight">

          <div className="text-sm font-extrabold tracking-wide text-[#111]"><span className="hidden sm:inline">BAJAJ&nbsp;</span>FINSERV</div>

          <div className="text-[10px] font-semibold tracking-wider text-[#C8693A] -mt-0.5">INSURANCE</div>

        </div>

      </div>

    </div>

  );

}

function Logo({ className = "h-9 w-auto", alt = "Bajaj Finserv Insurance" }) {

  const candidates = useMemo(() => getLogoCandidates(), []);

  const [src, setSrc] = useState(null);

  const [ready, setReady] = useState(false);



  useEffect(() => {

    let mounted = true;

    preloadFirstAvailable(candidates).then((found) => {

      if (!mounted) return;

      if (found) setSrc(found);

      setReady(true);

    });

    return () => { mounted = false; };

  }, [candidates]);



  if (!ready) {

    return <div aria-hidden className={className} style={{ width: 180, height: 36 }} />;

  }



  if (!src) {

    console.warn("[Logo] PNG not found at any known path. Rendering SVG fallback.", candidates);

    return <InlineBrand className={className.replace("w-auto", "").trim()} />;

  }

  return (

    <img

      src={src}

      alt={alt}

      className={className}

      loading="eager"

      onError={() => {

        console.warn("[Logo] Selected PNG failed at runtime. Switching to SVG fallback:", src);

        setSrc(null);

      }}

    />

  );

}

export default function BajajInsurance() {

  return (

    <div className="text-gray-800 bg-white font-sans selection:bg-[#C8693A]/10 selection:text-[#C8693A]">

      {/* Header */}

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:backdrop-blur border-b border-[#EAD9D2]">

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <a href="#hero" className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#C8693A] rounded-md">

            <Logo className="h-9 w-auto" />

          </a>



          {/* Desktop nav */}

          <nav className="hidden md:flex items-center gap-8 text-sm" aria-label="Primary">

            <a href="#plans" className="text-gray-700 hover:text-[#C8693A] focus:outline-none focus:ring-2 focus:ring-[#C8693A] rounded-md">Plans</a>

            <a href="#why" className="text-gray-700 hover:text-[#C8693A] focus:outline-none focus:ring-2 focus:ring-[#C8693A] rounded-md">Why Us</a>

            <a href="#testimonials" className="text-gray-700 hover:text-[#C8693A] focus:outline-none focus:ring-2 focus:ring-[#C8693A] rounded-md">Testimonials</a>

            <a href="#how" className="text-gray-700 hover:text-[#C8693A] focus:outline-none focus:ring-2 focus:ring-[#C8693A] rounded-md">How It Works</a>

            <a href="#support" className="text-gray-700 hover:text-[#C8693A] focus:outline-none focus:ring-2 focus:ring-[#C8693A] rounded-md">Support</a>

          </nav>



          {/* CTAs */}

          <div className="hidden sm:flex items-center gap-3">

            <a href="#login" className="rounded-2xl border border-[#C8693A] text-[#C8693A] px-4 py-2 text-sm hover:bg-[#C8693A]/5 focus:outline-none focus:ring-2 focus:ring-[#C8693A]">Login</a>

            <a href="#get-quote" className="rounded-2xl bg-[#C8693A] text-white px-4 py-2 text-sm hover:bg-[#b24e2a] focus:outline-none focus:ring-2 focus:ring-[#C8693A]">Get Quote</a>

          </div>



          {/* Mobile menu trigger */}

          <a href="#plans" className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#EAD9D2] text-[#C8693A]" aria-label="Jump to Plans">

            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>

          </a>

        </div>

      </header>



      {/* Hero */}

      <section id="hero" className="text-center py-20 bg-gradient-to-b from-white to-[#f8f3f1]">

        <div className="max-w-3xl mx-auto px-6">

          <h1 className="text-4xl md:text-5xl font-bold text-[#C8693A] leading-tight">Smarter insurance decisions, powered by Bajaj Finserv.</h1>

          <p className="mt-5 text-lg text-gray-600">Compare plans, understand your coverage, and choose with confidence. No jargon. No pushy sales.</p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

            <a href="tel:01204114856" className="bg-[#C8693A] text-white px-6 py-3 rounded-full text-base font-medium hover:bg-[#b24e2a] focus:outline-none focus:ring-2 focus:ring-[#C8693A]">Book a Free Call</a>

            <a href="https://wa.me/918816244903?text=Hi%20Bajaj%20Finserv%20Insurance%2C%20I%27d%20like%20to%20chat" target="_blank" rel="noreferrer" className="border border-[#C8693A] text-[#C8693A] px-6 py-3 rounded-full text-base font-medium inline-flex items-center gap-2 hover:bg-[#C8693A]/5 focus:outline-none focus:ring-2 focus:ring-[#C8693A]">

              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.5 11.5 0 0 0 3.4 19.3L2 22l2.9-.8A11.5 11.5 0 1 0 20.5 3.5ZM12 20.3a8.3 8.3 0 0 1-4.2-1.2l-.3-.2-2.5.7.7-2.4-.2-.3a8.3 8.3 0 1 1 6.5 3.4Zm4.7-6.2c-.3-.2-1.7-.8-2-1-.3-.1-.6-.2-.8.2-.2.3-.9 1-1.1 1.1-.2.2-.4.2-.7 0s-1.3-.5-2.4-1.5c-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.5.1-.7.3-.2.2-.9.8-.9 2 0 1.2.9 2.3 1 2.5.1.2 1.9 3 4.6 4.6 2.8 1.7 2.8 1.1 3.3 1.1.5 0 1.7-.8 1.9-1.4.2-.7.2-1.3.2-1.4 0-.2-.2-.3-.4-.4Z"/></svg>

              WhatsApp Us

            </a>

          </div>

        </div>

      </section>



      {/* Plans */}

      <section id="plans" className="py-16 bg-[#fffaf8]">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-[#C8693A] text-center mb-10">Our Insurance Plans</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition">

              <h3 className="text-lg font-semibold mb-2">Health Insurance</h3>

              <p className="text-gray-600 mb-4">Comprehensive medical coverage for you and your family.</p>

              <a href="#" className="text-[#C8693A] font-medium hover:underline">Explore Plans →</a>

            </div>

            <div className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition">

              <h3 className="text-lg font-semibold mb-2">Term Insurance</h3>

              <p className="text-gray-600 mb-4">Affordable protection to secure your family's future.</p>

              <a href="#" className="text-[#C8693A] font-medium hover:underline">Learn More →</a>

            </div>

            <div className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition">

              <h3 className="text-lg font-semibold mb-2">Motor Insurance</h3>

              <p className="text-gray-600 mb-4">Protection against accidents, theft, and damages.</p>

              <a href="#" className="text-[#C8693A] font-medium hover:underline">View Details →</a>

            </div>

          </div>

        </div>

      </section>



      {/* Why Us */}

      <section id="why" className="py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-[#C8693A] text-center mb-10">Why Choose Bajaj Finserv Insurance</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="p-6 rounded-xl bg-white border">

              <h4 className="font-semibold text-lg mb-2">Trusted Expertise</h4>

              <p className="text-gray-600">Backed by Bajaj Finserv's years of wealth and risk advisory.</p>

            </div>

            <div className="p-6 rounded-xl bg-white border">

              <h4 className="font-semibold text-lg mb-2">Personalized Guidance</h4>

              <p className="text-gray-600">Advisors who explain policies in plain language that fits your life.</p>

            </div>

            <div className="p-6 rounded-xl bg-white border">

              <h4 className="font-semibold text-lg mb-2">Transparency First</h4>

              <p className="text-gray-600">No hidden clauses, no pressure — just honest advice.</p>

            </div>

          </div>

        </div>

      </section>



      {/* Testimonials */}

      <section id="testimonials" className="py-16 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-[#C8693A] text-center mb-3">What our customers say</h2>

          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">Real experiences. Clear guidance. Faster decisions.</p>



          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Card 1 */}

            <div className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition">

              <div className="flex items-center gap-1 text-[#C8693A]" aria-label="5 star rating">

                {Array.from({ length: 5 }).map((_, i) => (

                  <svg key={i} viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 17.3l-6.2 3.3 1.2-6.9L2 8.8l7-1 3-6.1 3 6.1 7 1-5 4.9 1.2 6.9z"/></svg>

                ))}

              </div>

              <p className="text-gray-700 mt-3">"Health plan options finally made sense. The advisor showed what actually matters and helped me avoid add-ons I didn't need."</p>

              <div className="flex items-center gap-3 mt-4">

                <div className="w-10 h-10 rounded-full bg-[#F2E5E0] flex items-center justify-center text-[#C8693A] font-semibold">RS</div>

                <div>

                  <div className="font-semibold">Rohan Sharma</div>

                  <div className="text-sm text-gray-500">Health Insurance · Noida</div>

                </div>

              </div>

            </div>



            {/* Card 2 */}

            <div className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition">

              <div className="flex items-center gap-1 text-[#C8693A]" aria-label="5 star rating">

                {Array.from({ length: 5 }).map((_, i) => (

                  <svg key={i} viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 17.3l-6.2 3.3 1.2-6.9L2 8.8l7-1 3-6.1 3 6.1 7 1-5 4.9 1.2 6.9z"/></svg>

                ))}

              </div>

              <p className="text-gray-700 mt-3">"Got the right term cover without overspending. Clear comparisons, no sales push — just solid advice."</p>

              <div className="flex items-center gap-3 mt-4">

                <div className="w-10 h-10 rounded-full bg-[#F2E5E0] flex items-center justify-center text-[#C8693A] font-semibold">NG</div>

                <div>

                  <div className="font-semibold">Neha Gupta</div>

                  <div className="text-sm text-gray-500">Term Insurance · Delhi</div>

                </div>

              </div>

            </div>



            {/* Card 3 */}

            <div className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-md transition">

              <div className="flex items-center gap-1 text-[#C8693A]" aria-label="5 star rating">

                {Array.from({ length: 5 }).map((_, i) => (

                  <svg key={i} viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M12 17.3l-6.2 3.3 1.2-6.9L2 8.8l7-1 3-6.1 3 6.1 7 1-5 4.9 1.2 6.9z"/></svg>

                ))}

              </div>

              <p className="text-gray-700 mt-3">"Motor claim support was smooth and fast. The team coordinated everything — I barely lifted a finger."</p>

              <div className="flex items-center gap-3 mt-4">

                <div className="w-10 h-10 rounded-full bg-[#F2E5E0] flex items-center justify-center text-[#C8693A] font-semibold">AM</div>

                <div>

                  <div className="font-semibold">Arjun Mehta</div>

                  <div className="text-sm text-gray-500">Motor Insurance · Gurugram</div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* How It Works */}

      <section id="how" className="py-16 bg-[#fffaf8]">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-[#C8693A] text-center mb-10">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="p-6 rounded-xl bg-white border">

              <div className="text-[#C8693A] font-bold mb-2">1. Tell us about you</div>

              <p className="text-gray-600">Share a few basics so we understand your needs.</p>

            </div>

            <div className="p-6 rounded-xl bg-white border">

              <div className="text-[#C8693A] font-bold mb-2">2. Compare clearly</div>

              <p className="text-gray-600">We break down features, exclusions, and costs in plain English.</p>

            </div>

            <div className="p-6 rounded-xl bg-white border">

              <div className="text-[#C8693A] font-bold mb-2">3. Get covered</div>

              <p className="text-gray-600">Pick your plan and we'll help you complete the paperwork.</p>

            </div>

          </div>

        </div>

      </section>



      {/* Support CTA */}

      <section id="support" className="py-16">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-[#C8693A] mb-4">Need help deciding?</h2>

          <p className="text-gray-600 max-w-2xl mx-auto">Talk to a human. Our experts will suggest the right coverage for your stage of life, risk, and budget.</p>

          <div className="mt-6 flex items-center justify-center gap-4">

            <a href="tel:01204114856" className="bg-[#C8693A] text-white px-6 py-3 rounded-full text-base font-medium hover:bg-[#b24e2a] focus:outline-none focus:ring-2 focus:ring-[#C8693A]">Call 0120-4114856</a>

            <a href="mailto:contactus@bajajfinserv.com" className="border border-[#C8693A] text-[#C8693A] px-6 py-3 rounded-full text-base font-medium hover:bg-[#C8693A]/5 focus:outline-none focus:ring-2 focus:ring-[#C8693A]">Email Us</a>

          </div>

        </div>

      </section>



      {/* Footer */}

      <footer className="bg-white text-gray-700 pt-14 pb-10 border-t border-[#EAD9D2]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div>

              <div className="flex items-center gap-3 mb-3">

                <Logo className="h-8 w-auto" />

              </div>

              <p className="text-sm text-gray-600">Smarter insurance decisions, powered by Bajaj Finserv.</p>

            </div>



            <div>

              

              <div className="font-semibold text-white bg-[#C8693A] px-2 py-1 rounded w-fit">IRDAI Registration Number</div>

              <div className="mt-1 text-[#C8693A] font-medium">IMF186321110820160034</div>

              <div className="mt-4">

                <div className="font-semibold text-white bg-[#C8693A] px-2 py-1 rounded w-fit">Compliance Officer</div>

                <div className="text-[#C8693A]">compliance@bajajfinserv.com</div>

              </div>

            </div>



            <div>

              <div className="font-semibold text-white bg-[#C8693A] px-2 py-1 rounded w-fit">Contact Us</div>

              <address className="not-italic mt-1 text-[#C8693A]">

                1st &amp; 2nd Floor, G-5, Sector - 62, Noida, Uttar Pradesh - 201301

              </address>

              <div className="mt-1 text-[#C8693A]">

                <a href="tel:01204114856" className="hover:underline">0120-4114856</a> •

                <a href="tel:01204375615" className="hover:underline"> 0120-4375615</a> •

                <a href="tel:01204315268" className="hover:underline"> 0120-4315268</a>

              </div>

              <div className="mt-1 text-[#C8693A]"><a href="mailto:contactus@bajajfinserv.com" className="hover:underline">contactus@bajajfinserv.com</a></div>

            </div>

          </div>



          <div className="mt-8 text-[12px] text-gray-500 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-[#EAD9D2] pt-4">

            <div>© {new Date().getFullYear()} Bajaj Finserv Insurance Marketing Firm Pvt. Ltd. All rights reserved.</div>

            <div>A 100% subsidiary of Bajaj Finserv Private Wealth</div>

          </div>



          <div className="mt-6 text-[12px] text-gray-500 border-t border-[#EAD9D2] pt-4">

            <strong className="text-[#C8693A]">Disclaimer:</strong> The information contained in this website is presented purely for information purposes only provided as service to the internet community at large. It does not constitute insurance advice and we do not guarantee the accuracy, adequacy or the completeness of the information contained here.

          </div>



          {/* Secondary footer links (optional) */}

          <div className="mt-4 text-[12px] text-gray-500 flex flex-wrap gap-x-6 gap-y-2">

            <a href="#" className="hover:text-[#C8693A]">Privacy Policy</a>

            <a href="#" className="hover:text-[#C8693A]">Terms of Use</a>

            <a href="#" className="hover:text-[#C8693A]">Grievance Redressal</a>

            <a href="#" className="hover:text-[#C8693A]">Sitemap</a>

          </div>

        </div>

      </footer>



      {/* Floating WhatsApp helper (optional) */}

      <a

        href="https://wa.me/918816244903?text=Hi%20Bajaj%20Finserv%20Insurance%2C%20I%20need%20help%20with%20a%20policy"

        target="_blank"

        rel="noreferrer"

        className="fixed bottom-5 right-5 md:right-8 md:bottom-8 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg grid place-items-center hover:scale-105 transition focus:outline-none focus:ring-2 focus:ring-[#25D366]"

        aria-label="Chat on WhatsApp"

      >

        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.5 11.5 0 0 0 3.4 19.3L2 22l2.9-.8A11.5 11.5 0 1 0 20.5 3.5ZM12 20.3a8.3 8.3 0 0 1-4.2-1.2l-.3-.2-2.5.7.7-2.4-.2-.3a8.3 8.3 0 1 1 6.5 3.4Zm4.7-6.2c-.3-.2-1.7-.8-2-1-.3-.1-.6-.2-.8.2-.2.3-.9 1-1.1 1.1-.2.2-.4.2-.7 0s-1.3-.5-2.4-1.5c-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.5.1-.7.3-.2.2-.9.8-.9 2 0 1.2.9 2.3 1 2.5.1.2 1.9 3 4.6 4.6 2.8 1.7 2.8 1.1 3.3 1.1.5 0 1.7-.8 1.9-1.4.2-.7.2-1.3.2-1.4 0-.2-.2-.3-.4-.4Z"/></svg>

      </a>

    </div>

  );

}
