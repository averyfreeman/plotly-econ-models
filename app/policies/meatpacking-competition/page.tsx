import type { Metadata } from "next";
import { Box, Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { MeatpackingProjection } from "@/src/components/meatpacking-projection";
import { PageNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = { title: "Give Ranchers and Shoppers More Choices" };

export default function MeatpackingCompetitionPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Give Ranchers and Shoppers More Choices</Heading>
          <Text fontSize="lg">When ranchers have few nearby buyers, a regional meat processor can give them another place to sell. It can also give grocers another supplier. We could start with public financing, publish buying and wholesale prices, and transfer ownership to a farmer-worker cooperative once the plant is operating on stable terms.</Text>
          <Text>The proposal uses a concentration test to identify where to consider a new plant. We still need to know how far ranchers can ship livestock, whether the plant can operate at efficient scale, and how retailers would respond to wholesale prices. USDA studies these trade-offs and already runs a grant program for eligible processors that want to expand. <Link href="https://ers.usda.gov/amber-waves/2024/january/concentration-in-u-s-meatpacking-industry-and-how-it-affects-competition-and-cattle-prices" color="teal.fg" textDecoration="underline">USDA analysis of meatpacking competition</Link> · <Link href="https://www.rd.usda.gov/programs-services/business-programs/meat-and-poultry-processing-expansion-program-phase-4" color="teal.fg" textDecoration="underline">USDA processing expansion program</Link></Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the Jupyter discussion of public entry into concentrated markets in <Box as="code">policy-narrative_3.md</Box>.</Text>
        </Stack>

        <MeatpackingProjection />

        <Stack as="section" aria-labelledby="plant-costs" gap="3" maxW="4xl">
          <Heading as="h2" id="plant-costs" size="xl">What would it cost to add a processor?</Heading>
          <Text>To answer that, we need site and construction costs, animals processed per day, the share of capacity a plant can fill, and the time it takes to start production. The operating budget would need labor, inspection, cold storage, and transport costs. We would also need buyers willing to sign purchase agreements and a schedule for recovering any public investment.</Text>
          <Text>The notebook assigns grocery savings directly to each concentration test. It does not model how many plants we would need, when they would open, or their cost to taxpayers. The comparison shows annual savings under those assumptions once an entrant operates. A dated forecast and a net fiscal estimate depend on those plant and market inputs.</Text>
        </Stack>
      </Stack>
      <PageNavigation page={4} />
    </Container>
  );
}
