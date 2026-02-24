// src/pages/ProfileDashboard.jsx
import React, { useMemo, useState } from "react";

/**
 * Responsive Profile / Dashboard page (like your screenshot)
 * - Left sidebar menu
 * - Click menu => right content changes (no routing needed)
 * - Uses YOUR theme colors via rgb(var(--color-...))
 * - Mobile: sidebar becomes horizontal scroll tab bar
 */

export default function ProfileDashboard() {
  const [active, setActive] = useState("dashboard");

  const menu = useMemo(
    () => [
      { key: "dashboard", label: "Dashboard", icon: "dashboard" },
      { key: "personal", label: "Personal Info", icon: "person" },
      { key: "payment", label: "Payment Method", icon: "credit_card" },
      { key: "wishlist", label: "Wishlist", icon: "favorite" },
      { key: "address", label: "Address", icon: "location_on" },
      { key: "reviews", label: "Reviews", icon: "rate_review" },
      { key: "password", label: "Change Password", icon: "lock" },
      { key: "support", label: "Support Ticket", icon: "support_agent" },
      { key: "logout", label: "Logout", icon: "logout" },
    ],
    []
  );

  return (
    <main className="w-full bg-[rgb(var(--color-background))] text-[rgb(var(--color-text))]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Top breadcrumb + header */}
        <div className="mb-6">
          <p className="text-xs font-semisemibold tracking-widest uppercase text-[rgb(var(--color-text-muted))]">
            Home / Profile
          </p>
          <div className="mt-2 flex items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Your Dashboard
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            {/* Mobile: horizontal scroll */}
            <div className="lg:hidden -mx-4 px-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {menu
                  .filter((m) => m.key !== "logout")
                  .map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setActive(m.key)}
                      className={[
                        "shrink-0",
                        "px-4 py-2 rounded-xl border",
                        "text-sm font-semibold",
                        active === m.key
                          ? "bg-[rgb(var(--color-primary))] text-white border-[rgb(var(--color-primary))]"
                          : "bg-white text-[rgb(var(--color-text))] border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]/40",
                        "transition",
                      ].join(" ")}
                    >
                      {m.label}
                    </button>
                  ))}
              </div>
            </div>

            {/* Desktop: vertical */}
            <div className="hidden lg:block rounded-2xl border border-[rgb(var(--color-border))] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="px-5 py-4 border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))]">
                <p className="text-sm font-black">Your Dashboard</p>
              </div>

              <nav className="p-2">
                {menu.map((m) => {
                  const isActive = active === m.key;
                  const isLogout = m.key === "logout";

                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setActive(m.key)}
                      className={[
                        "w-full flex items-center gap-3",
                        "px-4 py-3 rounded-xl",
                        "text-sm font-semibold",
                        "transition",
                        isActive
                          ? "bg-[rgb(var(--color-primary))] text-white"
                          : isLogout
                          ? "text-[rgb(var(--color-danger))] hover:bg-[rgba(239,68,68,0.08)]"
                          : "text-[rgb(var(--color-text))] hover:bg-[rgb(var(--color-background-soft))]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "material-symbols-outlined text-[18px]",
                          isActive ? "text-white" : "text-[rgb(var(--color-text-muted))]",
                        ].join(" ")}
                        aria-hidden
                      >
                        {m.icon}
                      </span>
                      <span className="truncate">{m.label}</span>

                      {isActive ? (
                        <span className="ml-auto h-2 w-2 rounded-full bg-[rgb(var(--color-accent))]" />
                      ) : null}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <section className="lg:col-span-9">
            <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white shadow-[0_12px_28px_rgba(0,0,0,0.06)] overflow-hidden">
              {/* subtle top accent (premium) */}
              <div className="h-[3px] w-full bg-[rgb(var(--color-accent))] opacity-70" />

              <div className="p-5 sm:p-7">
                {active === "dashboard" && <DashboardPanel />}
                {active === "personal" && <PersonalInfoPanel />}
                {active === "payment" && <PaymentPanel />}
                {active === "wishlist" && <WishlistPanel />}
                {active === "address" && <AddressPanel />}
                {active === "reviews" && <ReviewsPanel />}
                {active === "password" && <PasswordPanel />}
                {active === "support" && <SupportPanel />}
                {active === "logout" && <LogoutPanel />}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

/* ---------------- Panels (static UI like screenshot) ---------------- */

function DashboardPanel() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm text-[rgb(var(--color-text-muted))] font-semisemibold">
            Hello, Shuvo
          </p>
          <h2 className="text-xl sm:text-2xl font-black">
            Welcome to your Profile
          </h2>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="New Orders" value="656" />
        <StatCard title="New Orders" value="656" />
        <StatCard title="New Orders" value="656" />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InfoCard title="Personal Information">
          <InfoRow label="Name" value="Shuvo khan" />
          <InfoRow label="Email" value="rafiqulislamusvbd@gmail.com" />
          <InfoRow label="Phone" value="01792166627" />
          <InfoRow label="City" value="Dhaka, Bangladesh" />
          <InfoRow label="Zip" value="4040" />
        </InfoCard>

        <InfoCard title="Shop Info">
          <InfoRow label="Name" value="Shuvo khan" />
          <InfoRow label="Email" value="rafiqulislamusvbd@gmail.com" />
          <InfoRow label="Phone" value="01792166627" />
          <InfoRow label="City" value="Dhaka, Bangladesh" />
          <InfoRow label="Zip" value="4040" />
        </InfoCard>
      </div>
    </div>
  );
}

function PersonalInfoPanel() {
  return (
    <PanelShell title="Personal Info" subtitle="Update your profile details.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="First Name" placeholder="Shuvo" />
        <Input label="Last Name" placeholder="Khan" />
        <Input label="Email" placeholder="rafiqulislamusvbd@gmail.com" />
        <Input label="Phone" placeholder="01792166627" />
        <Input label="City" placeholder="Dhaka" />
        <Input label="Zip" placeholder="4040" />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
        <button
          type="button"
          className="h-11 rounded-xl px-5 text-sm font-semibold border border-[rgb(var(--color-border))] bg-white hover:border-[rgb(var(--color-primary))]/40 transition"
        >
          Cancel
        </button>
        <button
          type="button"
          className="h-11 rounded-xl px-6 text-sm font-black bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] text-white transition shadow-[0_12px_22px_rgba(0,0,0,0.10)]"
        >
          Save Changes
        </button>
      </div>
    </PanelShell>
  );
}

function PaymentPanel() {
  return (
    <PanelShell title="Payment Method" subtitle="Manage your saved payment methods.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MiniCard title="Visa •••• 4242" subtitle="Expires 08/28" />
        <MiniCard title="Mastercard •••• 1144" subtitle="Expires 01/27" />
      </div>
    </PanelShell>
  );
}

function WishlistPanel() {
  return (
    <PanelShell title="Wishlist" subtitle="Your saved items.">
      <div className="space-y-3">
        <LineItem title="iPhone 12 Pro Max 128GB" meta="$38 • Qty 1" />
        <LineItem title="MacBook Air M3" meta="$1,299 • Qty 1" />
        <LineItem title="Sony WH-1000XM5" meta="$348 • Qty 1" />
      </div>
    </PanelShell>
  );
}

function AddressPanel() {
  return (
    <PanelShell title="Address" subtitle="Manage shipping addresses.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MiniCard title="Home" subtitle="Dhaka, Bangladesh • 4040" />
        <MiniCard title="Office" subtitle="Gulshan, Dhaka • 1212" />
      </div>
    </PanelShell>
  );
}

function ReviewsPanel() {
  return (
    <PanelShell title="Reviews" subtitle="Your recent product reviews.">
      <div className="space-y-3">
        <LineItem title="iPhone 16 Pro" meta="⭐⭐⭐⭐☆ • Great device" />
        <LineItem title="Sony WH-1000XM5" meta="⭐⭐⭐⭐⭐ • Amazing sound" />
      </div>
    </PanelShell>
  );
}

function PasswordPanel() {
  return (
    <PanelShell title="Change Password" subtitle="Keep your account secure.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Current Password" placeholder="••••••••" />
        <Input label="New Password" placeholder="••••••••" />
        <Input label="Confirm Password" placeholder="••••••••" />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="h-11 rounded-xl px-6 text-sm font-black bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] text-white transition"
        >
          Update Password
        </button>
      </div>
    </PanelShell>
  );
}

function SupportPanel() {
  return (
    <PanelShell title="Support Ticket" subtitle="Create a ticket for help.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Subject" placeholder="Delivery issue" />
        <Input label="Order ID" placeholder="#12345" />
        <Textarea label="Message" placeholder="Write your issue..." />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="h-11 rounded-xl px-6 text-sm font-black bg-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary-dark))] text-white transition"
        >
          Submit Ticket
        </button>
      </div>
    </PanelShell>
  );
}

function LogoutPanel() {
  return (
    <PanelShell title="Logout" subtitle="Are you sure you want to logout?">
      <div className="mt-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] p-4">
        <p className="text-sm text-[rgb(var(--color-text-muted))]">
          This is a UI section. Connect your auth logic here.
        </p>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-end">
        <button
          type="button"
          className="h-11 rounded-xl px-5 text-sm font-semibold border border-[rgb(var(--color-border))] bg-white transition hover:border-[rgb(var(--color-primary))]/40"
        >
          Cancel
        </button>
        <button
          type="button"
          className="h-11 rounded-xl px-6 text-sm font-black bg-[rgb(var(--color-danger))] text-white hover:opacity-90 transition"
        >
          Logout
        </button>
      </div>
    </PanelShell>
  );
}

/* ---------------- small UI parts ---------------- */

function StatCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-text))] text-white overflow-hidden shadow-[0_10px_26px_rgba(0,0,0,0.10)]">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-widest uppercase text-white/70">
            {title}
          </p>
          <span className="material-symbols-outlined text-white/80" aria-hidden>
            shopping_bag
          </span>
        </div>
        <p className="mt-3 text-3xl font-black">{value}</p>
      </div>
      <div className="h-2 bg-[rgb(var(--color-accent))]" />
    </div>
  );
}

function InfoCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white overflow-hidden">
      <div className="px-5 py-4 bg-[rgb(var(--color-background-soft))] border-b border-[rgb(var(--color-border))]">
        <p className="text-sm font-black">{title}</p>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <span className="text-xs font-semibold uppercase tracking-widest text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
      <span className="text-sm font-semisemibold text-[rgb(var(--color-text))] text-right break-all">
        {value}
      </span>
    </div>
  );
}

function PanelShell({ title, subtitle, children }) {
  return (
    <div>
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-black">{title}</h2>
        <p className="mt-1 text-sm text-[rgb(var(--color-text-muted))]">
          {subtitle}
        </p>
      </div>

      <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-white">
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

function MiniCard({ title, subtitle }) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] p-5">
      <p className="font-black">{title}</p>
      <p className="mt-1 text-sm text-[rgb(var(--color-text-muted))]">{subtitle}</p>
      <button
        type="button"
        className="mt-4 h-10 rounded-xl px-4 text-sm font-black bg-white border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]/40 transition"
      >
        Manage
      </button>
    </div>
  );
}

function LineItem({ title, meta }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background-soft))] px-4 py-3">
      <p className="font-semibold truncate">{title}</p>
      <p className="text-sm font-semisemibold text-[rgb(var(--color-text-muted))] shrink-0">
        {meta}
      </p>
    </div>
  );
}

function Input({ label, placeholder }) {
  return (
    <label className="block">
      <span className="block text-xs font-black uppercase tracking-widest text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
      <input
        placeholder={placeholder}
        className={[
          "mt-2 w-full h-11 rounded-xl",
          "border border-[rgb(var(--color-border))] bg-white",
          "px-4 text-sm font-semisemibold",
          "outline-none",
          "focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]/40",
          "transition",
        ].join(" ")}
      />
    </label>
  );
}

function Textarea({ label, placeholder }) {
  return (
    <label className="block sm:col-span-2">
      <span className="block text-xs font-black uppercase tracking-widest text-[rgb(var(--color-text-muted))]">
        {label}
      </span>
      <textarea
        placeholder={placeholder}
        rows={5}
        className={[
          "mt-2 w-full rounded-xl",
          "border border-[rgb(var(--color-border))] bg-white",
          "px-4 py-3 text-sm font-semisemibold",
          "outline-none",
          "focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]/40",
          "transition",
          "resize-none",
        ].join(" ")}
      />
    </label>
  );
}