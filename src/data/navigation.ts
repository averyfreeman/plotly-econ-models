import { healthcareModules } from "./healthcare-model";

export const destinations = [
  { label: "Chapter 1", href: "/policies/initial-taxation-recapturing" },
  { label: "Chapter 2", href: "/policies/tariff-reform" },
  { label: "Chapter 3", href: "/policies/housing-supply" },
  { label: "Chapter 4", href: "/policies/retail-payments" },
  { label: "Chapter 5", href: "/policies/meatpacking-competition" },
  { label: "Chapter 6", href: "/policies/stock-buybacks" },
  { label: "Chapter 7", href: "/policies/public-education" },
  { label: "Policy Glossary", href: "/glossary" },
  { label: "Model demo", href: "/demo" },
] as const;

export const healthcareHub = { label: "Healthcare Overview", href: "/healthcare" } as const;

export const healthcareDestinations = healthcareModules.map(mod => ({
  id: mod.id,
  label: mod.shortTitle,
  title: mod.title,
  href: mod.href,
}));
