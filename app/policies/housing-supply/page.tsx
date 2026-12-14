import type { Metadata } from "next";
import { Box, Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { HousingProjection } from "@/src/components/housing-projection";
import { PageNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = { title: "Build More Starter Homes and Make Room for Them" };

export default function HousingSupplyPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Build More Starter Homes and Make Room for Them</Heading>
          <Text fontSize="lg">We can help families afford a place to live by financing more starter homes and affordable rentals. We also have to make room for those homes. When zoning limits what we can build, more funding can compete for the same scarce land and construction capacity. Compare what happens when we fund construction on its own and when we pair the same investment with zoning reform.</Text>
          <Text>Housing took the largest share of U.S. consumer spending in 2024. Auckland’s experience also gives us an example of zoning reform that led to more construction. We use that evidence to explain the policy. The dollar effects below come from the notebook’s illustrative U.S. assumptions. <Link href="https://www.bls.gov/opub/reports/consumer-expenditures/2024/home.htm" color="teal.fg" textDecoration="underline">U.S. spending data</Link> · <Link href="https://doi.org/10.1016/j.jue.2023.103555" color="teal.fg" textDecoration="underline">Auckland construction study</Link></Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the Jupyter narrative on postwar construction and zoning in <Box as="code">policy-narrative_3.md</Box>.</Text>
        </Stack>

        <HousingProjection />

        <Stack as="section" aria-labelledby="housing-funding" gap="3" maxW="4xl">
          <Heading as="h2" id="housing-funding" size="xl">Where would the money come from?</Heading>
          <Text>We model new federal capital without a dedicated source of revenue. The Treasury would need to borrow for any cash the program spends before offsets or repayments arrive. The notebook counts 35% of each commitment toward the modeled deficit and treats the other 65% as potentially recoverable. With no repayment schedule, the debt projection describes that accounting assumption. Actual borrowing would depend on when the government pays out and recovers the money. <Link href="https://www.cbo.gov/publication/56309" color="teal.fg" textDecoration="underline">Congressional Budget Office on federal credit and borrowing</Link></Text>
          <Text>Housing authorities and experienced nonprofit developers could work together and combine eligible federal grants with local funds and private investment. We assign no funding offsets to existing programs. For the dwelling count, we use a fixed $400,000 development cost, rounded from a recent King County affordable-housing benchmark that includes land. <Link href="https://www.hud.gov/program_offices/public_indian_housing/programs/ph/hope6/mfph" color="teal.fg" textDecoration="underline">HUD mixed-finance public housing</Link> · <Link href="https://wshfc.org/sites/default/files/2026-04/20251219BlacklineWSHFCCostDataReportFY2024-25.pdf#page=8" color="teal.fg" textDecoration="underline">Washington development cost report</Link></Text>
        </Stack>
      </Stack>
      <PageNavigation page={2} />
    </Container>
  );
}
