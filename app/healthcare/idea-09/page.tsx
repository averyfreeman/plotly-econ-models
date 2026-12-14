import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea09Projection } from "@/src/components/healthcare/idea-09-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 09: Productive Healthcare Capital Markets",
};

export default function HealthcareIdea09Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 09</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Productive Healthcare Capital Markets
          </Heading>
          <Text fontSize="lg">
            Capital markets do not require billing opacity—they require transparent, risk-adjusted returns. Infrastructure bonds, drug-development royalty securities, population-health outcome contracts, care-capacity REITs, and catastrophic-risk bonds give Wall Street and private equity scalable ways to finance health without monetizing out-of-network complexity.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Scope &amp; illustrative parameters:</strong> Anchored to the $5.3T U.S. health economy (CMS, 2024). The $100M diabetes-prevention outcome contract ($250M validated savings split $140M investor / $110M payer at default) is a <strong>single-program illustration</strong> in 2024 dollars. Source module: <Box as="code">docs/healthcare-idea_09.md</Box>.
          </Text>
        </Stack>

        <Idea09Projection />

        <Stack as="section" aria-labelledby="idea09-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea09-tradeoffs" size="xl">Counterfactual measurement &amp; clinical-independence guardrails</Heading>
          <Text>
            <strong>Real risk transfer:</strong> In a pay-for-success outcome contract, private investors—not taxpayers—lose capital if a prevention program fails to generate audited expenditure reductions (drag the validated-savings slider below $100M above to inspect investor downside).
          </Text>
          <Text>
            <strong>Risks and losses:</strong> Private-equity roll-ups built on out-of-network billing and local monopoly leverage lose viability. Meanwhile, outcome contracts require rigorous counterfactual auditing, and care-capacity REITs require strict statutory firewalls keeping real-estate owners out of clinical decisions.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={8} />
    </Container>
  );
}
