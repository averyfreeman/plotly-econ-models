import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea03Projection } from "@/src/components/healthcare/idea-03-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 03: Canonical Bundled Prices",
};

export default function HealthcareIdea03Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 03</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Canonical Bundled Prices Replacing Confidential Chargemasters
          </Heading>
          <Text fontSize="lg">
            Transparency rules layered onto fragmented bills still leave patients guessing what a procedure will cost. Canonical all-in episode bundles publish facility, surgeon, anesthesia, imaging/pathology, and maximum routine patient liability upfront—making surprise ancillary bills impossible by construction.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence &amp; scope boundary:</strong> CMS hospital price transparency rules (updated 2026) mandate machine-readable cash prices, payer rates, and allowed amounts; CBO documents wide commercial price dispersion. The procedure figures below are <strong>illustrative single-episode patient examples</strong> in 2024 dollars, kept distinct from population-wide household averages. Source module: <Box as="code">docs/healthcare-idea_03.md</Box>.
          </Text>
        </Stack>

        <Idea03Projection />

        <Stack as="section" aria-labelledby="idea03-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea03-tradeoffs" size="xl">Emergency-care boundary &amp; provider trade-offs</Heading>
          <Text>
            <strong>Where shopping stops:</strong> True emergency and trauma care is not shoppable and is governed by the standardized all-payer schedule (Idea 01) with capped patient cost-sharing rather than upfront consumer comparison.
          </Text>
          <Text>
            <strong>Winners and losers:</strong> Efficient ambulatory surgery centers and coordinated hospital teams gain volume by publishing competitive, predictable bundles; providers and staffing groups relying on fragmented ancillary markups or balance billing lose margin.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={2} />
    </Container>
  );
}
