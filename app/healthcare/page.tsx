import type { Metadata } from "next";
import { Box, Card, Container, Heading, Link, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import {
  HEALTHCARE_PRICE_YEAR,
  US_NHE_2024_TRILLIONS,
  WORKING_FAMILY_HOUSEHOLDS_MILLIONS,
  healthcareModules,
} from "@/src/data/healthcare-model";

export const metadata: Metadata = {
  title: "Healthcare — Universal Healthcare Market Utility",
  description: "Ten interactive policy modules examining how to remove U.S. healthcare complexity while substituting productive private-capital returns.",
};

const grandBargainRows = [
  { today: "Thousands of confidential hospital-insurer contracts & narrow networks", replacement: "All-payer commercial reference-price ranges & near-universal access", idea: "Idea 01", href: "/healthcare/idea-01" },
  { today: "Insurers profit partly from network leverage & access friction", replacement: "Regulated financial utility: risk-adjusted benchmarks + supplemental tiers", idea: "Idea 02", href: "/healthcare/idea-02" },
  { today: "Opaque chargemasters & surprise out-of-network ancillary bills", replacement: "Canonical bundled prices for predictable care; surprise bills impossible", idea: "Idea 03", href: "/healthcare/idea-03" },
  { today: "Granular CPT/ICD upcoding & 47-line revenue-cycle warfare", replacement: "Standardized payment groups separated from clinical coding", idea: "Idea 04", href: "/healthcare/idea-04" },
  { today: "Pervasive manual prior-authorization delays", replacement: "4-tier national standard (85–90% exempt) + deemed-approval rule", idea: "Idea 05", href: "/healthcare/idea-05" },
  { today: "PBM spread pricing, retained rebates & affiliated steering", replacement: "Explicit auditable PBM admin fee + 100% rebate pass-through + savings share", idea: "Idea 06", href: "/healthcare/idea-06" },
  { today: "Monopoly drug unit pricing ($180k+/yr) restricting access", replacement: "Securitizable multi-year federal innovation annuities", idea: "Idea 07", href: "/healthcare/idea-07" },
  { today: "Missing market for clinical trials on expired-patent generics", replacement: "Federal Therapeutic Discovery Prizes ($100M–$2B) for off-patent repurposing", idea: "Idea 08", href: "/healthcare/idea-08" },
  { today: "Wall Street / PE monetizing billing & network complexity", replacement: "Infrastructure bonds, drug royalties, outcome contracts, care REITs, cat-bonds", idea: "Idea 09", href: "/healthcare/idea-09" },
  { today: "Political veto by incumbents facing sudden revenue collapse", replacement: "Declining transition dividend sharing savings & funding worker retraining", idea: "Idea 10", href: "/healthcare/idea-10" },
] as const;

export default function HealthcareOverviewPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase" letterSpacing="wider">
            Healthcare Section · Universal Healthcare Market Utility
          </Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Simplifying U.S. Healthcare Without Pretending Profit Disappears
          </Heading>
          <Text fontSize="lg">
            U.S. health spending reached <strong>${US_NHE_2024_TRILLIONS} trillion in {HEALTHCARE_PRICE_YEAR}</strong> (18% of GDP, CMS National Health Expenditure Accounts), with administrative expenses estimated at 15%–25% of total spending (JAMA review). These ten interactive modules explore a single institutional question: what if private insurers, hospitals, drug developers, PBMs, and capital markets earned returns for assuming measurable risk, financing innovation, and lowering total cost—rather than manufacturing transactional complexity?
          </Text>
          <Text fontSize="sm" color="fg.muted">
            Adapted from <Box as="code">docs/healthcare-refined.md</Box> and <Box as="code">docs/healthcare-idea_01.md</Box>–<Box as="code">10.md</Box>. All scenario sliders are deterministic illustrations in {HEALTHCARE_PRICE_YEAR} dollars, not official forecasts. Population household estimates use the lower 60% of U.S. households by income (an explicit income proxy of {WORKING_FAMILY_HOUSEHOLDS_MILLIONS} million households); single-patient and single-drug examples are kept strictly separate.
          </Text>
        </Stack>

        <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
          <Card.Root>
            <Card.Body>
              <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Cited Baseline (CMS 2024)</Text>
              <Heading as="p" size="2xl" mt="1">${US_NHE_2024_TRILLIONS}T / yr</Heading>
              <Text fontSize="sm" color="fg.muted" mt="1">18% of U.S. GDP; commercial hospital prices average &gt;2× Medicare (CBO).</Text>
            </Card.Body>
          </Card.Root>
          <Card.Root>
            <Card.Body>
              <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Cited Admin Share (JAMA)</Text>
              <Heading as="p" size="2xl" mt="1">15%–25%</Heading>
              <Text fontSize="sm" color="fg.muted" mt="1">Provider billing ranges from ~$20 (primary care) to $200+ (inpatient surgery).</Text>
            </Card.Body>
          </Card.Root>
          <Card.Root>
            <Card.Body>
              <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Cited PBM Concentration (FTC)</Text>
              <Heading as="p" size="2xl" mt="1">~80% / &gt;90%</Heading>
              <Text fontSize="sm" color="fg.muted" mt="1">Top 3 PBMs process ~80% of U.S. prescriptions; top 6 account for &gt;90%.</Text>
            </Card.Body>
          </Card.Root>
        </SimpleGrid>

        <Stack as="section" aria-labelledby="modules-heading" gap="4">
          <Heading as="h2" id="modules-heading" size="xl">Interactive Policy Modules (Ideas 01–10)</Heading>
          <SimpleGrid as="ol" listStyle="none" columns={{ base: 1, md: 2 }} gap="4">
            {healthcareModules.map(mod => (
              <Box as="li" key={mod.href}>
                <Link asChild display="block" p="5" borderWidth="1px" borderRadius="xl" bg="bg.panel" h="100%">
                  <NextLink href={mod.href}>
                    <Stack gap="2">
                      <Text fontWeight="semibold" color="teal.fg">{mod.shortTitle} →</Text>
                      <Text fontSize="sm">{mod.question}</Text>
                      <Text fontSize="xs" color="fg.muted">{mod.scopeNote}</Text>
                    </Stack>
                  </NextLink>
                </Link>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>

        <Stack as="section" aria-labelledby="bargain-heading" gap="4">
          <Heading as="h2" id="bargain-heading" size="xl">The Grand Bargain: Baseline vs. Market Utility</Heading>
          <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Baseline vs proposed healthcare replacement table">
            <Table.Root size="sm" striped minW="640px">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader scope="col">Module</Table.ColumnHeader>
                  <Table.ColumnHeader scope="col">Current Baseline</Table.ColumnHeader>
                  <Table.ColumnHeader scope="col">Proposed Replacement</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {grandBargainRows.map(row => (
                  <Table.Row key={row.href}>
                    <Table.Cell as="th" scope="row" whiteSpace="nowrap">
                      <Link asChild color="teal.fg" fontWeight="semibold">
                        <NextLink href={row.href}>{row.idea}</NextLink>
                      </Link>
                    </Table.Cell>
                    <Table.Cell>{row.today}</Table.Cell>
                    <Table.Cell>{row.replacement}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Box>
          <Text fontSize="sm" color="fg.muted">
            <strong>Trade-off caveat:</strong> Eliminating hundreds of billions of dollars in economic rents cannot permanently preserve every incumbent&apos;s present earnings. High-margin dominant hospital systems and opaque PBM spread lines face real margin compression, addressed transparently in each module and through the declining transition dividend in Idea 10.
          </Text>
        </Stack>

        <Box borderTopWidth="1px" pt="5">
          <Link asChild color="teal.fg" fontWeight="semibold">
            <NextLink href="/">← Back to Table of Contents</NextLink>
          </Link>
        </Box>
      </Stack>
    </Container>
  );
}
