import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea02Projection } from "@/src/components/healthcare/idea-02-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 02: Insurance as a Regulated Financial Utility",
};

export default function HealthcareIdea02Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 02</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Insurance as a Regulated Financial Utility
          </Heading>
          <Text fontSize="lg">
            When core coverage and provider access are standardized, insurers receive risk-adjusted annual benchmarks per enrollee and retain a regulated share of validated efficiency savings—subject to strict clinical access floors—while competing freely in optional supplemental markets.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence &amp; illustrative assumptions:</strong> Built on the $5.3T U.S. health spending baseline (CMS, 2024) and JAMA&apos;s 15%–25% administrative-overhead estimate. The $8,700/yr standard-adult benchmark and 2.6× / 8.5× risk multipliers are illustrative parameters. Source module: <Box as="code">docs/healthcare-idea_02.md</Box>.
          </Text>
        </Stack>

        <Idea02Projection />

        <Stack as="section" aria-labelledby="idea02-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea02-tradeoffs" size="xl">Trade-offs, risk-adjustment audits &amp; supplemental tiers</Heading>
          <Text>
            <strong>Profit substitution:</strong> Private insurers continue earning steady regulated returns on core population health management plus unconstrained margins on optional supplemental products (private rooms, concierge primary care, international coverage, elective services, enhanced rehabilitation).
          </Text>
          <Text>
            <strong>Risks and costs:</strong> Risk-adjusted benchmarks create a well-known gaming risk (&ldquo;risk-score upcoding&rdquo;) that can inflate public and pool outlays without genuine health improvements. Independent clinical access floors and risk-adjustment audits are mandatory fiscal guardrails.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={1} />
    </Container>
  );
}
