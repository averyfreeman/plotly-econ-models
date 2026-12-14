import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea06Projection } from "@/src/components/healthcare/idea-06-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 06: Transparent PBM Fees & Performance Arbitrage",
};

export default function HealthcareIdea06Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 06</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Transparent PBM Fees &amp; Performance Arbitrage
          </Heading>
          <Text fontSize="lg">
            Pharmacy Benefit Managers perform real formulary, claims, and specialty-logistics work, but hidden spread pricing and rebate retention reward inflated list prices. Replacing opacity with an auditable flat fee, 100% rebate pass-through, and a performance share of demonstrated savings turns PBMs into productive arbitrageurs.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence:</strong> FTC staff reported that the three largest PBMs process nearly 80% of U.S. prescriptions and the six largest account for over 90%, with billions in affiliated-pharmacy markups above estimated acquisition cost. The $1,400/yr member drug spend and $17 PMPM / $700→$12 substitution parameters are illustrative (2024 dollars). Source module: <Box as="code">docs/healthcare-idea_06.md</Box>.
          </Text>
        </Stack>

        <Idea06Projection />

        <Stack as="section" aria-labelledby="idea06-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea06-tradeoffs" size="xl">Trade-offs &amp; PBM profit substitution</Heading>
          <Text>
            <strong>Productive arbitrage:</strong> Shifting utilization from a $700 drug to a therapeutically equivalent $12 generic saves $688; sharing 20% of that verified net savings lets PBMs earn substantial profits for lowering total drug spending rather than engineering higher list prices.
          </Text>
          <Text>
            <strong>Losses and oversight:</strong> Vertically integrated PBM conglomerates lose their highest-margin opaque spread and rebate-retention streams. Independent community pharmacies require transparent dispensing-fee floors and strict anti-steering audits.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={5} />
    </Container>
  );
}
