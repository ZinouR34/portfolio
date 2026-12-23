"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Barcode,
  BarChart3,
  Boxes,
  FileSpreadsheet,
  Moon,
  ShieldCheck,
  Smartphone,
  Truck,
  UserCog,
  Users,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

const stack = ["Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL", "TailwindCSS", "shadcn/ui"];

type Screen = { title: string; caption: string; src: string };

/** Admin (desktop) modules — shown as large alternating rows. */
const adminScreens: Screen[] = [
  {
    title: "Admin dashboard",
    caption:
      "Revenue, stock value, low-stock count and today's activity up top, with a full delivery breakdown, a 14-day revenue chart and order-status split. Employees get their own scoped view with just their numbers.",
    src: "/projects/stockflow/dashboard.png",
  },
  {
    title: "Orders",
    caption:
      "Every order the team has taken, with client, the employee who created it, total and a colour-coded status — draft, shipment created, in delivery, cancelled. Searchable and exportable.",
    src: "/projects/stockflow/orders.png",
  },
  {
    title: "Products",
    caption:
      "The full catalog with SKU, category, average cost, sale price, live stock and status — plus quick actions to add stock or create a product.",
    src: "/projects/stockflow/products-list.png",
  },
  {
    title: "Categories",
    caption:
      "Group products into categories with descriptions and a live product count on each one.",
    src: "/projects/stockflow/categories-list.png",
  },
  {
    title: "Stock movements",
    caption:
      "An audit register of every entry, exit and adjustment — with quantity delta, reason and timestamp. Order shipments write their own stock-out lines automatically.",
    src: "/projects/stockflow/stock-list.png",
  },
  {
    title: "Deliveries (DHD)",
    caption:
      "Shipment tracking with carrier tracking numbers, live status, the employee who created each one and last-sync time. One button re-syncs every shipment; a mock provider covers testing before the real DHD API is connected.",
    src: "/projects/stockflow/deliveries.png",
  },
  {
    title: "Employees & performance",
    caption:
      "The admin creates staff accounts and tracks each one — orders taken, delivered, returns and revenue — with roles and active status at a glance.",
    src: "/projects/stockflow/employees.png",
  },
  {
    title: "Settings & delivery rates",
    caption:
      "Company details and the DHD carrier connection (token stored server-side, never sent to the browser), plus per-wilaya home and stop-desk delivery rates synced from the carrier.",
    src: "/projects/stockflow/settings.png",
  },
];

/** Employee (mobile) experience — shown in phone frames. */
const employeeScreens: Screen[] = [
  {
    title: "Their orders",
    caption:
      "Employees work from their phone — a focused list of the orders they've taken, ready to search or export.",
    src: "/projects/stockflow/emp-orders.jpg",
  },
  {
    title: "New order",
    caption:
      "Record a sale on the spot: existing or new client, sale channel (including e-commerce cash-on-delivery), address, wilaya and notes.",
    src: "/projects/stockflow/emp-new-order.jpg",
  },
  {
    title: "Role-limited menu",
    caption:
      "Employees only see what they need — Orders, Deliveries and Clients. Products, stock, employees and settings stay admin-only, enforced down to the database.",
    src: "/projects/stockflow/emp-menu.jpg",
  },
];

const features = [
  { icon: ShieldCheck, title: "Role-Based Access", text: "Distinct Admin and Employee roles, enforced from the UI down to Postgres RLS." },
  { icon: Boxes, title: "Stock Control", text: "Entries, exits, adjustments and inventory with a full movement register." },
  { icon: Truck, title: "Carrier Deliveries", text: "DHD shipments with a mock provider for instant end-to-end testing." },
  { icon: Barcode, title: "SKU & Barcodes", text: "SKUs and generated barcodes for every product in the catalog." },
  { icon: FileSpreadsheet, title: "PDF & Excel Export", text: "One-click exports on orders, products, stock, deliveries and employees." },
  { icon: BarChart3, title: "Live Analytics", text: "Revenue charts, status breakdowns and employee performance." },
  { icon: UserCog, title: "Username Auth", text: "Usernames mapped to synthetic emails — no address to manage." },
  { icon: Smartphone, title: "Works On Mobile", text: "Employees run the day from their phone; admins get the full desktop." },
  { icon: Moon, title: "Dark Mode", text: "A polished French UI that works in light and dark themes." },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function ScreenRow({ screen, index }: { screen: Screen; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <motion.div
      {...fadeUp}
      className={`grid items-center gap-8 ${
        flipped
          ? "lg:grid-cols-[1.6fr_1fr] lg:[&>*:first-child]:order-2"
          : "lg:grid-cols-[1fr_1.6fr]"
      }`}
    >
      <div className={flipped ? "lg:text-right" : ""}>
        <p className="font-display text-sm font-extrabold text-primary">
          {String(index + 1).padStart(2, "0")} · Admin module
        </p>
        <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {screen.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{screen.caption}</p>
      </div>
      <div className="group relative overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_30px_60px_-30px_rgba(24,18,13,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-30px_rgba(245,166,35,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-border bg-muted/60 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" aria-hidden />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" aria-hidden />
          <span className="size-2.5 rounded-full bg-[#28C840]" aria-hidden />
        </div>
        <div className="relative aspect-[2/1]">
          <Image
            src={screen.src}
            alt={screen.title}
            fill
            sizes="(max-width: 1024px) 92vw, 660px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </motion.div>
  );
}

export function StockFlowCaseStudy() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4">
        <nav className="mx-auto mt-3 flex max-w-5xl items-center justify-between rounded-full border border-border/80 bg-background/85 py-2 pl-3 pr-2.5 shadow-[0_18px_45px_-20px_rgba(24,18,13,0.35)] backdrop-blur-xl">
          <Button asChild variant="ghost" size="sm">
            <Link href="/#projects">
              <ArrowLeft className="size-4" />
              Back to portfolio
            </Link>
          </Button>
          <span className="font-display hidden text-sm font-bold tracking-tight sm:block">
            {site.shortName}
            <span className="text-primary">.</span>
          </span>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/#contact">Contact me</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="overflow-x-clip">
        {/* Hero */}
        <section className="relative pt-32 sm:pt-36">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-16 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl dark:bg-primary/10"
          />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
            <motion.div {...fadeUp}>
              <Badge variant="solid" className="px-4 py-1.5">
                ★ Case Study · Internal ERP
              </Badge>
            </motion.div>
            <motion.h1
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.08 }}
              className="font-display mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              StockFlow
              <span className="text-primary"> — Inventory & Delivery ERP</span>
            </motion.h1>
            <motion.p
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              A single-company ERP for a B2B wholesale and cash-on-delivery business. It ties the
              whole operation together — products, stock, orders, clients, employees, carrier
              deliveries and reports — behind clean Admin and Employee roles.
            </motion.p>
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-2"
            >
              {stack.map((tech) => (
                <Badge key={tech} className="px-3.5 py-1.5 text-[13px]">
                  {tech}
                </Badge>
              ))}
            </motion.div>
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.32 }}
              className="mt-8 flex flex-wrap justify-center gap-3"
            >
              <Button asChild size="lg">
                <a href="/demo/stock.html" target="_blank" rel="noopener noreferrer">
                  <Boxes className="size-4" />
                  Try the stock demo
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="size-4" />
                  View the code
                </a>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Admin modules */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
          <motion.div {...fadeUp} className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground shadow-sm">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              The Admin Cockpit
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Eight modules, one system
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              From the first stock entry to a delivered, paid order — the admin runs every part of
              the business from one place.
            </p>
          </motion.div>

          <div className="flex flex-col gap-16">
            {adminScreens.map((screen, i) => (
              <ScreenRow key={screen.title} screen={screen} index={i} />
            ))}
          </div>
        </section>

        {/* Employee mobile experience */}
        <section className="border-y border-border bg-muted/30">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
            <motion.div {...fadeUp} className="mb-12 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground shadow-sm">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                The Employee, On Mobile
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Staff run the day from their phone
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                The same app, scoped to an employee&apos;s role — take orders on the go, without ever
                touching admin data.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {employeeScreens.map((shot, i) => (
                <motion.div
                  key={shot.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_24px_50px_-24px_rgba(245,166,35,0.45)]">
                    <div className="relative mx-auto mt-6 w-[74%] overflow-hidden rounded-[1.6rem] border-[6px] border-secondary shadow-xl dark:border-black">
                      <div className="relative aspect-[9/16]">
                        <Image
                          src={shot.src}
                          alt={shot.title}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 74vw, (max-width: 1024px) 36vw, 260px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                    <CardContent className="p-6 text-center">
                      <p className="font-display text-sm font-extrabold text-primary">
                        {String(i + 1).padStart(2, "0")} · Employee
                      </p>
                      <h3 className="font-display mt-1 text-lg font-bold tracking-tight">
                        {shot.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {shot.caption}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
          <motion.div {...fadeUp} className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground shadow-sm">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              Under The Hood
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Built for real daily use
            </h2>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <CardContent className="p-6">
                    <span className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-primary/15 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <feature.icon className="size-5" />
                    </span>
                    <h3 className="font-display text-base font-bold tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {feature.text}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Architecture note */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <motion.div {...fadeUp}>
            <Card className="overflow-hidden">
              <CardContent className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                <div>
                  <p className="font-display text-sm font-extrabold text-primary">Architecture</p>
                  <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Feature-sliced & secure by default
                  </h3>
                </div>
                <p className="leading-relaxed text-muted-foreground">
                  The codebase is organized by domain: each feature owns its components and server
                  actions (role guard → Zod validation → RPC/write → revalidate), while reads live in
                  dedicated services. Access is enforced twice — in the app and again with PostgreSQL
                  row-level security — so an employee can never reach admin data, even through the
                  API.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
          <motion.div {...fadeUp}>
            <Card className="bg-secondary text-secondary-foreground dark:bg-card dark:text-card-foreground">
              <CardContent className="flex flex-col items-center gap-5 p-10 text-center sm:p-14">
                <h2 className="font-display max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Need a system to run your business?
                </h2>
                <p className="max-w-xl text-secondary-foreground/70 dark:text-muted-foreground">
                  I build internal tools and ERPs end to end — inventory, orders, deliveries,
                  roles and reporting, tailored to how your team actually works.
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                  <Button asChild size="lg">
                    <Link href="/#contact">
                      Get in touch
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-secondary-foreground/25 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 dark:border-border dark:text-foreground dark:hover:bg-accent"
                  >
                    <Link href="/#projects">More projects</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
