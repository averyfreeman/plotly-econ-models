import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea07Projection } from "@/src/components/healthcare/idea-07-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 07: Pharmaceutical Innovation Annuities",
};

export default function HealthcareIdea07Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 07</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Pharmaceutical Innovation Annuities
          </Heading>
          <Text fontSize="lg">
            Expected pharmaceutical profits drive R&amp;D investment, but rewarding breakthroughs through $180,000/year monopoly unit prices restricts patient access. A multi-year federal innovation contract converts uncertain monopoly cash flows into securitizable annuities in exchange for near-marginal unit prices and universal U.S. access.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence &amp; scope boundary:</strong> CBO research confirms expected future returns materially affect marginal drug R&amp;D. The $24B/12-year annuity and $180,000/yr monopoly figures are <strong>illustrative single-breakthrough-therapy examples</strong> (2024 dollars), kept distinct from population-wide household averages. Source module: <Box as="code">docs/healthcare-idea_07.md</Box>.
          </Text>
        </Stack>

        <Idea07Projection />

        <Stack as="section" aria-labelledby="idea07-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea07-tradeoffs" size="xl">Public-finance &amp; valuation trade-offs</Heading>
          <Text>
            <strong>Direct federal fiscal cost:</strong> Unlike private monopoly pricing (which is hidden inside commercial premiums and coinsurance), a federal innovation annuity puts $1B–$3B/year per major breakthrough directly on the federal budget—partially offset by lower Medicare/Medicaid unit-price drug spending.
          </Text>
          <Text>
            <strong>Valuation risk:</strong> Patent holders gain predictable, securitizable receivables that lower R&amp;D financing costs, while established cash-cow therapies lose uncapped volume upside. Rigorous, independent clinical-value boards are required so taxpayers do not overpay for incremental drugs.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={6} />
    </Container>
  );
}
