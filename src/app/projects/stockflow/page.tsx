import type { Metadata } from "next";
import { StockFlowCaseStudy } from "@/components/case-study/stockflow";

export const metadata: Metadata = {
  title: "StockFlow — Inventory & Delivery ERP — Case Study",
  description:
    "Full presentation of StockFlow, an internal ERP for a B2B wholesale and cash-on-delivery business: products, stock movements, orders, clients, employees, carrier (DHD) deliveries and PDF/Excel reports, with admin and employee roles. Built with Next.js, TypeScript and Supabase.",
  openGraph: {
    title: "StockFlow — Inventory & Delivery ERP — Case Study",
    description:
      "Role-based ERP for stock, orders and deliveries — built with Next.js, TypeScript, Supabase and PostgreSQL.",
    url: "/projects/stockflow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StockFlow — Inventory & Delivery ERP — Case Study",
    description:
      "Role-based ERP for stock, orders and deliveries — built with Next.js, TypeScript, Supabase and PostgreSQL.",
  },
};

export default function StockFlowCaseStudyPage() {
  return <StockFlowCaseStudy />;
}
