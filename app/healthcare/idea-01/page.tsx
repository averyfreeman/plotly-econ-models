import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea01Projection } from "@/src/components/healthcare/idea-01-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 01: All-Payer National Payment Framework",
};

export default function HealthcareIdea01Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 01</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            All-Payer National Payment Framework &amp; Abolishing Provider Networks
          </Heading>
          <Text fontSize="lg">
            Instead of every commercial insurer individually contracting with every hospital and clinic—renegotiating the same appendectomy hundreds of times—an all-payer commercial schedule lets participating providers treat patients covered by any participating insurer under structured Medicare-referenced ranges.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence:</strong> U.S. health spending reached $5.3 trillion in 2024 (CMS); CBO found commercial hospital payments average more than 2× Medicare rates with wide market-power variation; JAMA estimates administrative spending at 15%–25% of NHE. Source module: <Box as="code">docs/healthcare-idea_01.md</Box>.
          </Text>
        </Stack>

        <Idea01Projection />

        <Stack as="section" aria-labelledby="idea01-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea01-tradeoffs" size="xl">Trade-offs, public finances &amp; open data needs</Heading>
          <Text>
            <strong>Profit substitution:</strong> Private insurers remain profitable by competing on actuarial risk management, claims administration, fraud detection, disease management, and care coordination rather than narrow-network leverage. Rural critical-access facilities and primary-care practices receive explicit stability multipliers.
          </Text>
          <Text>
            <strong>Losses and fiscal effects:</strong> Dominant urban hospital systems currently extracting 250%–350%+ of Medicare lose substantial commercial margin. Lower employer premiums reduce the federal tax exclusion for employer-sponsored coverage (modestly improving federal receipts), offset slightly by all-payer rate-setting oversight costs. Do not double-count commercial savings shown here with Idea 02 or Idea 10.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={0} />
    </Container>
  );
}
