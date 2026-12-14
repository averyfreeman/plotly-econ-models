import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea04Projection } from "@/src/components/healthcare/idea-04-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 04: Separating Clinical Coding from Revenue Optimization",
};

export default function HealthcareIdea04Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 04</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Separating Clinical Coding from Revenue Optimization
          </Heading>
          <Text fontSize="lg">
            Medicine needs rich clinical classification, but tying reimbursement to tens of thousands of granular fee-for-service codes fuels an expensive coding-and-denial arms race. Collapsing 47 billable surgical line items into standardized payment groups with explicit complication add-ons automates adjudication.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Cited evidence:</strong> Empirical billing-cost research estimates provider billing and insurance-related (BIR) costs from ~$20 for primary-care visits to $200+ for inpatient surgical encounters; JAMA estimates total administrative spending at 15%–25% of U.S. NHE ($5.3T in 2024, CMS). National volumes and pass-through shares are illustrative. Source module: <Box as="code">docs/healthcare-idea_04.md</Box>.
          </Text>
        </Stack>

        <Idea04Projection />

        <Stack as="section" aria-labelledby="idea04-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea04-tradeoffs" size="xl">Workforce transition &amp; implementation costs</Heading>
          <Text>
            <strong>Clinical capacity gain:</strong> Physicians, nurses, and clinics reclaim substantial documentation time currently spent defending billing codes, while automated adjudication cuts accounts-receivable delays.
          </Text>
          <Text>
            <strong>Explicit transition cost:</strong> Simplifying payment groups shrinks demand for revenue-cycle, coding, and payer claims-audit roles and requires one-time EHR/clearinghouse migration spending. Retraining guarantees funded through the declining transition dividend (Idea 10) are essential to manage labor displacement fairly.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={3} />
    </Container>
  );
}
