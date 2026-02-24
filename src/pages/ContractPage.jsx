// src/pages/ContactPage.jsx
import React from "react";

/**
 * Contact Page (React + Tailwind)
 * Uses YOUR theme variables:
 *  rgb(var(--color-primary)) etc.
 * NOTE: Keep Material Symbols font in index.html if you use those icons.
 */

export default function ContactPage() {
  return (
    <main className="flex-1 py-10 lg:py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full bg-[rgb(var(--color-background))]">
      <div className="mb-12">
        <h1 className="text-[rgb(var(--color-text))] text-4xl md:text-6xl font-black leading-tight tracking-[-0.003em]">
          Contact Us
        </h1>
        <p className="text-[rgb(var(--color-text-muted))] text-lg mt-4 max-w-2xl">
          We'd love to hear from you. Whether you have a question about our products,
          pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      {/* Split Layout Container */}
      <div className="flex flex-col lg:flex-row bg-white rounded-xl shadow-2xl overflow-hidden border border-[rgb(var(--color-border))]">
        {/* Left Column: Dark Information Box */}
        <div className="w-full lg:w-2/5 bg-[rgb(var(--color-primary-dark))] p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Abstract Background Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[rgb(var(--color-accent))]/10 rounded-full -ml-24 -mb-24 blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl font-semibold mb-6">Contact us</h2>

            <p className="text-white/80 text-lg mb-12 leading-relaxed">
              Our team is here to help you with your inquiries. Reach out to us via email
              or phone, or fill out the form and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <InfoRow
                icon="mail"
                label="Email Us"
                value="contact@luxe.com"
              />
              <InfoRow
                icon="phone"
                label="Call Us"
                value="520-245-2465"
              />
              <InfoRow
                icon="location_on"
                label="Visit Us"
                value="123 Luxury Avenue, Paris"
              />
            </div>
          </div>

          {/* Social */}
          <div className="mt-16 relative z-10">
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all"
                href="#"
                aria-label="Twitter"
              >
                <TwitterIcon />
              </a>
              <a
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all"
                href="#"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Light Form */}
        <div className="w-full lg:w-3/5 p-8 md:p-12">
          <h2 className="text-[rgb(var(--color-text))] text-2xl font-bold tracking-tight mb-8">
            TALK WITH US
          </h2>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="First name">
                <Input placeholder="e.g. Alex" type="text" />
              </Field>
              <Field label="Last name">
                <Input placeholder="e.g. Morgan" type="text" />
              </Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Email address">
                <Input placeholder="alex@company.com" type="email" />
              </Field>
              <Field label="Phone number">
                <Input placeholder="+1 (555) 000-0000" type="tel" />
              </Field>
            </div>

            <Field label="Select a topic">
              <select
                className={[
                  "w-full rounded-lg",
                  "border border-[rgb(var(--color-border))]",
                  "bg-white text-[rgb(var(--color-text))]",
                  "py-3 px-4",
                  "focus:ring-2 focus:ring-[rgb(var(--color-primary))]/30 focus:border-[rgb(var(--color-primary))]/40",
                  "transition-all appearance-none cursor-pointer",
                ].join(" ")}
                defaultValue=""
              >
                <option disabled value="">
                  How can we help you?
                </option>
                <option value="sales">Sales Inquiry</option>
                <option value="support">Customer Support</option>
                <option value="billing">Billing &amp; Payments</option>
                <option value="other">General Inquiry</option>
              </select>
            </Field>

            <Field label="Message">
              <textarea
                className={[
                  "w-full rounded-lg",
                  "border border-[rgb(var(--color-border))]",
                  "bg-white text-[rgb(var(--color-text))]",
                  "py-3 px-4",
                  "focus:ring-2 focus:ring-[rgb(var(--color-primary))]/30 focus:border-[rgb(var(--color-primary))]/40",
                  "transition-all resize-none",
                ].join(" ")}
                placeholder="Tell us about your project or inquiry..."
                rows={4}
              />
            </Field>

            <div className="pt-4">
              <button
                className={[
                  "w-full md:w-auto min-w-[200px] h-14",
                  "bg-[rgb(var(--color-accent))] hover:opacity-90",
                  "text-white text-lg font-bold rounded-lg",
                  "shadow-lg hover:shadow-xl",
                  "transform hover:-translate-y-0.5 active:translate-y-0",
                  "transition-all",
                ].join(" ")}
                type="submit"
              >
                Send message
              </button>

              <p className="text-xs text-[rgb(var(--color-text-muted))] mt-4">
                By clicking "Send message", you agree to our{" "}
                <a
                  className="underline hover:text-[rgb(var(--color-primary))]"
                  href="#"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Location/Map Component */}
      <div className="mt-16 bg-white rounded-xl p-6 border border-[rgb(var(--color-border))] flex flex-col md:flex-row items-center gap-8 shadow-sm">
        <div className="w-full md:w-1/3">
          <h3 className="text-xl font-bold mb-2 text-[rgb(var(--color-text))]">
            Our Headquarters
          </h3>
          <p className="text-[rgb(var(--color-text-muted))] mb-6 leading-relaxed">
            Located in the heart of the luxury district. Come visit our flagship showroom.
          </p>

          <button
            type="button"
            className="flex items-center gap-2 text-[rgb(var(--color-primary))] font-bold hover:gap-3 transition-all"
          >
            <span>View on Google Maps</span>
            <span className="material-symbols-outlined text-sm" aria-hidden>
              arrow_forward
            </span>
          </button>
        </div>

        <div className="w-full md:w-2/3 h-64 bg-[rgb(var(--color-background-soft))] rounded-lg relative overflow-hidden">
          <img
            alt="Minimalist map placeholder"
            className="w-full h-full object-cover opacity-80"
            data-alt="Modern minimalist city map of Paris"
            data-location="Paris, France"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkc7jry2aXClElvhZBLcWgYhBmdvvRfCEOkZTzWvAz6Shdk983DyM5arNhRrVzq2zUuNUXsBpj4xed6R1K-NhVNlbJ0vL6o8Ee67JvaUOAQ99DxWNz9J7w-KIFSRYapgX_S54CSIKzS9QfycPFoX1s_VdLRwj_yK4IWT1MHGODsxrUGWNPV1qIKceN4tkYIp4-kOVGtp_nurNY9hY_jeJDjKgoqNJpht9HH14OrWTjfoDWM29xdvfFoFyVYR21mBCMkqIDNctt2KU"
            loading="lazy"
            decoding="async"
          />

          <div className="absolute inset-0 bg-[rgb(var(--color-primary))]/10 mix-blend-multiply" />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="size-12 bg-[rgb(var(--color-accent))] rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
              <span className="material-symbols-outlined text-white" aria-hidden>
                location_on
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* -------------------- Small UI helpers -------------------- */

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[rgb(var(--color-text))] text-sm font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

function Input({ placeholder, type }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={[
        "w-full rounded-lg",
        "border border-[rgb(var(--color-border))]",
        "bg-white text-[rgb(var(--color-text))]",
        "py-3 px-4",
        "focus:ring-2 focus:ring-[rgb(var(--color-primary))]/30 focus:border-[rgb(var(--color-primary))]/40",
        "transition-all",
      ].join(" ")}
    />
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-5">
      <div className="bg-white/10 p-3 rounded-lg flex items-center justify-center">
        <span
          className="material-symbols-outlined text-[rgb(var(--color-secondary))]"
          aria-hidden
        >
          {icon}
        </span>
      </div>
      <div>
        <p className="text-sm font-medium text-white/60 uppercase tracking-widest">
          {label}
        </p>
        <p className="text-xl font-semibold mt-1">{value}</p>
      </div>
    </div>
  );
}

/* -------------------- Icons (inline svg) -------------------- */

function TwitterIcon() {
  return (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}