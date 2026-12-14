import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea05Projection } from "@/src/components/healthcare/idea-05-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 05: Tiered National Prior Authorization",
};

export default function HealthcareIdea05Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 05</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Tiered National Prior Authorization &amp; Deemed-Approval Rule
          </Heading>
          <Text fontSize="lg">
            Prior authorization has legitimate uses for $750,000 experimental or unusual therapies, but applying manual review to routine evidence-based care exhausts clinicians and delays patients. A 4-tier national standard exempts 85%–90% of routine orders, automates structured criteria in seconds, and enforces &ldquo;no response within SLA = approved.&rdquo;
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence:</strong> CMS has mandated standardized electronic prior authorization (e-PA) APIs taking effect in 2027 across federal health programs. The tier shares, clinician-hour weights, and utilization-leakage index below are illustrative scenario assumptions. Source module: <Box as="code">docs/healthcare-idea_05.md</Box>.
          </Text>
        </Stack>

        <Idea05Projection />

        <Stack as="section" aria-labelledby="idea05-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea05-tradeoffs" size="xl">Utilization-control trade-offs &amp; governance</Heading>
          <Text>
            <strong>Flipping the cost of delay:</strong> Automatic deemed approval when a payer misses its statutory turnaround clock shifts the financial incentive from stalling claims to maintaining fast clinical review for genuinely complex Tier C and Tier D orders.
          </Text>
          <Text>
            <strong>Explicit trade-off:</strong> Expanding Tier A exemptions too far without periodic clinical-guideline audits can increase low-value imaging or procedures, raising total claims spend. Public-private clinical criteria updates must run continuously alongside the API standard.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={4} />
    </Container>
  );
}
