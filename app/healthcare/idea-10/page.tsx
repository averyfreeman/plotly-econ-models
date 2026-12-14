import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea10Projection } from "@/src/components/healthcare/idea-10-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 10: Declining Transition Dividend",
};

export default function HealthcareIdea10Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 10</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Declining Transition Dividend (&ldquo;Buying Out the Complexity&rdquo;)
          </Heading>
          <Text fontSize="lg">
            Hundreds of billions of dollars in enterprise value, debt, software, and administrative payroll depend on today&apos;s billing and intermediary complexity. A declining transition dividend shares verified simplification savings across households, government, worker retraining, and tapering incumbent transition payments—making reform politically and financially survivable.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence &amp; non-overlapping caveat:</strong> Anchored to CMS 2024 ($5.3T NHE) and JAMA&apos;s 15%–25% administrative-cost estimate. The $250B/yr simplification pool and 40%/20%/15%/15%/10% Year 1 split are illustrative (2024 dollars). This pool represents the <strong>aggregate simplification dividend</strong> across Ideas 01–06—do not add it on top of individual module savings. Source module: <Box as="code">docs/healthcare-idea_10.md</Box>.
          </Text>
        </Stack>

        <Idea10Projection />

        <Stack as="section" aria-labelledby="idea10-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea10-tradeoffs" size="xl">Political-economy trade-offs &amp; sunset discipline</Heading>
          <Text>
            <strong>Delayed full household capture:</strong> Households and employers capture 40% of simplification savings in Year 1 rather than 100%, rising to 62.5% after the incumbent transition horizon ends. That short-term delay is the explicit price of funding worker retraining guarantees and avoiding abrupt hospital or insurer debt defaults.
          </Text>
          <Text>
            <strong>Statutory sunset risk:</strong> Critics will legitimately object to transitional payouts to incumbents that profited from complexity. Binding automatic sunset dates and enforceable workforce-retraining conditions are essential so transition payments do not become permanent subsidies.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={9} />
    </Container>
  );
}
