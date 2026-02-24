// src/components/FooterPremium.jsx
import React from "react";

const DotLink = ({ children, href = "#" }) => (
  <a
    href={href}
    className="text-[rgb(var(--color-primary-light))] hover:text-[rgb(var(--color-accent))]
               text-base transition-colors duration-200 flex items-center gap-2 group"
  >
    <span
      className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--color-accent))] opacity-0 group-hover:opacity-100 transition-opacity"
      aria-hidden="true"
    />
    {children}
  </a>
);

const SocialBtn = ({ label, children, href = "#" }) => (
  <a
    href={href}
    aria-label={label}
    className="w-10 h-10 rounded-xl bg-white/10 border border-white/10
               flex items-center justify-center text-white/80
               hover:bg-[rgb(var(--color-accent))] hover:text-white transition-all duration-300"
  >
    {children}
  </a>
);

const PayBadge = ({ label, icon }) => (
  <div className="px-3 py-1 rounded-lg border border-white/10 bg-white/10 backdrop-blur flex items-center gap-1">
    <span className="text-[rgb(var(--color-accent))]">{icon}</span>
    <span className="text-[10px] font-bold text-white/90">{label}</span>
  </div>
);

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Premium dark background using your primary */}
      <div className="relative overflow-hidden bg-[rgb(var(--color-primary-dark))] text-white">
        {/* Premium layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/0 to-black/25" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_20%_0%,rgba(199,161,74,0.18),transparent_60%),radial-gradient(900px_500px_at_90%_20%,rgba(0,200,150,0.12),transparent_55%)]" />
        <div className="absolute -top-28 -right-28 h-[420px] w-[420px] rounded-full bg-[rgb(var(--color-accent))]/15 blur-3xl" />
        <div className="absolute -bottom-28 -left-28 h-[520px] w-[520px] rounded-full bg-white/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
          {/* TOP GRID (responsive fixed) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* About */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 grid place-items-center">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"
                      stroke="rgb(var(--color-accent))"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Logo</h2>
                  <p className="text-xs text-white/60">Premium Electronics Store</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/70 max-w-sm">
                Premium electronics for the modern world. Innovation and quality delivered to your doorstep.
                We curate only the finest tech for your lifestyle.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <SocialBtn label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z"
                      fill="currentColor"
                    />
                  </svg>
                </SocialBtn>

                <SocialBtn label="Website">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9-9 4.03-9 9 4.03 9 9 9z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path d="M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path
                      d="M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </SocialBtn>

                <SocialBtn label="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M10 15l5-3-5-3v6z" fill="currentColor" />
                    <path
                      d="M21 7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </SocialBtn>
              </div>
            </div>

            {/* Feature */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/90">
                Feature
              </h3>
              <ul className="mt-6 space-y-2  ">
                <li><DotLink>About Us</DotLink></li>
                <li><DotLink>Terms &amp; Conditions</DotLink></li>
                <li><DotLink>Best Products</DotLink></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/90">
                Quick Links
              </h3>
              <ul className="mt-6 space-y-2">
                <li><DotLink>Blog</DotLink></li>
                <li><DotLink>Tracking Order</DotLink></li>
                <li><DotLink>Become Seller</DotLink></li>
              </ul>
            </div>

            {/* Help Center */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/90">
                Help Center
              </h3>
              <ul className="mt-6 space-y-2">
                <li><DotLink>Flash Sale</DotLink></li>
                <li><DotLink>FAQ</DotLink></li>
                <li><DotLink>Support</DotLink></li>
              </ul>

              {/* Contact small block (premium) */}
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/60">Need help?</p>
                <p className="mt-1 text-sm font-semibold text-white/90">support@electra.com</p>
                <p className="mt-1 text-sm font-semibold text-white/90">+880 1XXX-XXXXXX</p>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="mt-12 pt-7 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()}{" "}
              <span className="text-white font-semibold">Webnion</span>. All Rights Reserved.
            </div>

            <div className="flex flex-wrap justify-center items-center gap-3">
              <PayBadge
                label="VISA"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M4 7h16v10H4V7z" stroke="currentColor" strokeWidth="2" />
                    <path d="M7 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                }
              />
              <PayBadge
                label="MASTER"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M7 12a5 5 0 1010 0 5 5 0 10-10 0z" stroke="currentColor" strokeWidth="2" />
                    <path d="M9.5 12a5 5 0 007 0" stroke="currentColor" strokeWidth="2" />
                  </svg>
                }
              />
              <PayBadge
                label="PAYPAL"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 20h3a5 5 0 005-5V8a4 4 0 00-4-4H7l-2 16z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
              <PayBadge
                label="APPLE PAY"
                icon={
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M16 8c-.6-1.2-.2-2.6.9-3.4M12 7c-1.2 0-2.4.7-3 1.8-1.3 2.4 0 7.2 3 7.2s4.3-4.8 3-7.2C14.4 7.7 13.2 7 12 7z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}