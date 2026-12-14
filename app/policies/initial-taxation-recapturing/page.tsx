import type { Metadata } from "next";
import { Box, Container, Heading, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { PageNavigation } from "@/src/components/site-navigation";
import { TaxProjection } from "@/src/components/tax-projection";

export const metadata: Metadata = { title: "Initial Taxation Recapturing Proposal" };

const laws = [
  {
    year: "2001",
    name: "Economic Growth and Tax Relief Reconciliation Act",
    description: "Congress created a 10% income tax bracket and scheduled reductions in higher individual rates in the first round of Bush tax cuts.",
    href: "https://www.govinfo.gov/content/pkg/PLAW-107publ16/html/PLAW-107publ16.htm",
  },
  {
    year: "2003",
    name: "Jobs and Growth Tax Relief Reconciliation Act",
    description: "Congress accelerated the earlier rate cuts and generally set the top rate on qualified dividends and long-term capital gains at 15% in the second round of Bush tax cuts.",
    href: "https://www.govinfo.gov/content/pkg/PLAW-108publ27/html/PLAW-108publ27.htm",
  },
  {
    year: "2013",
    name: "American Taxpayer Relief Act of 2012",
    description: "Congress kept many of the earlier cuts and restored the 39.6% top individual rate. The president signed the law in January 2013.",
    href: "https://www.govinfo.gov/content/pkg/PLAW-112publ240/html/PLAW-112publ240.htm",
  },
  {
    year: "2017",
    name: "Tax Cuts and Jobs Act",
    description: "Congress lowered the top individual rate to 37% and set the federal corporate income tax rate at 21%, down from the previous top rate of 35%.",
    href: "https://www.govinfo.gov/content/pkg/PLAW-115publ97/html/PLAW-115publ97.htm",
  },
  {
    year: "2025",
    name: "2025 reconciliation law",
    description: "Congress made the individual rate schedule from the 2017 law permanent, keeping the 37% top rate.",
    href: "https://www.irs.gov/irb/2025-45_IRB",
  },
];

export default function InitialTaxationRecapturingPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Initial Taxation Recapturing Proposal</Heading>
          <Text fontSize="lg">We can restore federal revenue by revisiting selected tax cuts Congress passed from 2001 onward. Our starting proposal restores selected tax rules for higher incomes, investment income, corporations, and large estates. We keep the lower income brackets, standard deduction, and child tax credit protections that households rely on.</Text>
          <Text>A broad return to earlier rules would also raise taxes for many households lower on the income scale. We can compare those paths before we decide which changes to make. The model uses illustrative revenue amounts for the whole proposal. Each law below contributes historical context, and the model treats the proposed changes as a single revenue input.</Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the project’s Jupyter narrative on restoring pre-2001 tax rules. Source section in <Box as="code">policy-narrative_2.md</Box>, “What Restoring the Pre-2001 (Late-1990s) Tax Code Changes.”</Text>
        </Stack>

        <Stack as="figure" gap="4" aria-labelledby="timeline-heading">
          <Heading as="h2" id="timeline-heading" size="xl">How federal tax law changed</Heading>
          <SimpleGrid as="ol" listStyle="none" m="0" p="0" columns={{ base: 1, sm: 2, xl: 5 }} gap="4">
            {laws.map(({ year, name, description, href }) => (
              <Stack as="li" key={year} borderTopWidth="2px" borderColor="teal.fg" pt="3" gap="2">
                <Text color="teal.fg" fontSize="xl" fontWeight="bold">{year}</Text>
                <Heading as="h3" size="sm"><Link href={href} textDecoration="underline">{name}</Link></Heading>
                <Text color="fg.muted" fontSize="sm">{description}</Text>
              </Stack>
            ))}
          </SimpleGrid>
          <Text as="figcaption" fontSize="sm" color="fg.muted">The dates mark changes in law. The projections below start in 2026 and measure the combined proposal.</Text>
        </Stack>

        <TaxProjection />

        <Stack as="section" aria-labelledby="closing-heading" gap="4" maxW="4xl">
          <Heading as="h2" id="closing-heading" size="xl">Why must we make these changes?</Heading>
          <Text>We should restore revenue now so we borrow less and carry less debt than we otherwise would. When the Treasury relies less on borrowing, it eases pressure on long-term interest rates and leaves more room for private investment. The Federal Reserve sets its own short-term policy rate. Our budget choices shape the pressure federal borrowing puts on longer-term financing. <Link href="https://www.cbo.gov/publication/61230" color="teal.fg" textDecoration="underline">Congressional Budget Office analysis</Link></Text>
          <Text>We should protect the money households use for groceries, rent, and other essentials. Families with limited cash reserves often spend a larger share of extra income quickly. That spending supports local businesses and the jobs they provide. In our comparison, selective restoration preserves the income that the broader tax increase would take from the lower 60% by income. We can strengthen public finances and keep that spending in our communities. <Link href="https://www.federalreserve.gov/econres/feds/files/2024038pap.pdf" color="teal.fg" textDecoration="underline">Federal Reserve research on household spending</Link></Text>
        </Stack>
      </Stack>
      <PageNavigation page={0} />
    </Container>
  );
}
