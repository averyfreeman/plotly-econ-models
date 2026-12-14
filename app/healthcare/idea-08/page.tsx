import type { Metadata } from "next";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";
import { Idea08Projection } from "@/src/components/healthcare/idea-08-projection";
import { HealthcareNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = {
  title: "Idea 08: Off-Patent Drug Discovery Prizes",
};

export default function HealthcareIdea08Page() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Text fontSize="sm" fontWeight="semibold" color="teal.fg" textTransform="uppercase">Healthcare Idea 08</Text>
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>
            Federal Therapeutic Discovery Prizes for Off-Patent Drug Repurposing
          </Heading>
          <Text fontSize="lg">
            If a $7 expired-patent generic could prevent a $20,000 medical condition, society could save billions—yet no firm owns enough exclusivity to finance a $300 million clinical trial. Outcome-linked federal discovery prizes turn off-patent drug repurposing into a portfolio-investable asset class while releasing proven treatments into immediate generic competition.
          </Text>
          <Text fontSize="sm" color="fg.muted">
            <strong>Evidence &amp; illustrative parameters:</strong> Consistent with CBO findings on patent-driven R&amp;D incentives, off-patent indications suffer from a classic missing-market problem. The $3B Generic Drug Discovery Fund (10 Phase III trials at $300M each) and $100M–$2B prize tiers are illustrative (2024 dollars). Source module: <Box as="code">docs/healthcare-idea_08.md</Box>.
          </Text>
        </Stack>

        <Idea08Projection />

        <Stack as="section" aria-labelledby="idea08-tradeoffs" gap="3" maxW="4xl">
          <Heading as="h2" id="idea08-tradeoffs" size="xl">Asymmetric fiscal protection &amp; investor downside</Heading>
          <Text>
            <strong>Pay only for validated results:</strong> Taxpayers pay $0 when a repurposing trial fails—private discovery funds absorb the full R&amp;D downside (try lowering the success-rate slider to 10% above to see the negative investor return).
          </Text>
          <Text>
            <strong>Displaced incumbents &amp; governance:</strong> Manufacturers of expensive patented therapies displaced by proven generics lose revenue. Independent FDA/NIH/PCORI adjudication is required so prizes reward hard clinical endpoints rather than weak surrogate markers.
          </Text>
        </Stack>
      </Stack>
      <HealthcareNavigation index={7} />
    </Container>
  );
}
