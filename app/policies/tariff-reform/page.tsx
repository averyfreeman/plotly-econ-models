import type { Metadata } from "next";
import { Box, Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { PageNavigation } from "@/src/components/site-navigation";
import { TariffProjection } from "@/src/components/tariff-projection";

export const metadata: Metadata = { title: "Replace Broad Tariffs with Targeted Duties" };

export default function TariffReformPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Replace Broad Tariffs with Targeted Duties</Heading>
          <Text fontSize="lg">We can lower the cost of making things here by removing broad tariffs on imported parts and materials. We can also lower prices on goods that families buy when practical U.S. substitutes are scarce. In both cases, we give up customs revenue. We can see how much of the fiscal room from selective tax restoration we would use to cover that cost.</Text>
          <Text>We would keep a narrow option for targeted duties, including on some finished goods. Before we keep a duty, we should name the capability we want to build, show how U.S. producers can expand, and check what the duty costs the businesses that rely on those goods. An imported input can matter to national resilience too. Earlier steel tariffs increased domestic steel production while reducing output among industries that used the protected inputs. <Link href="https://www.usitc.gov/press_room/news_release/2023/er0315_63679.htm" color="teal.fg" textDecoration="underline">U.S. International Trade Commission analysis</Link></Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the Jupyter narrative on repealing tariffs on manufacturing inputs and goods with few domestic substitutes in <Box as="code">policy-narrative_2.md</Box>.</Text>
        </Stack>

        <TariffProjection />

        <Stack as="section" aria-labelledby="trade-relationships" gap="4" maxW="4xl">
          <Heading as="h2" id="trade-relationships" size="xl">What this means for our trading relationships</Heading>
          <Text>When we publish clear rules and give our trading partners time to respond, businesses can plan purchases and investment with more confidence. In April 2025, trade announcements coincided with unusually volatile Treasury markets and a loss of some of the price premium investors normally pay for holding Treasuries. That episode shows why predictability matters. How partners respond to a new policy still depends on what we retain and how we negotiate. <Link href="https://www.ecb.europa.eu/press/financial-stability-publications/fsr/special/html/ecb.fsrart202511_01~fdf147a04a.en.html" color="teal.fg" textDecoration="underline">European Central Bank analysis</Link></Text>
          <Text>Families can gain purchasing power when retail prices fall. Federal Reserve research found that some of the 2025 tariff increases reached the prices households paid, with different effects across products. The Congressional Budget Office also found that changes to tariff policy through July 2026 raised projected deficits relative to its February baseline. Those findings give us reason to track both prices and revenue when we revise tariffs. <Link href="https://www.federalreserve.gov/econres/feds/paying-more-and-buying-less-2025-tariffs-and-us-household-spending.htm" color="teal.fg" textDecoration="underline">Federal Reserve research</Link> · <Link href="https://www.cbo.gov/publication/62704" color="teal.fg" textDecoration="underline">Congressional Budget Office update</Link></Text>
        </Stack>

        <Box as="details" maxW="4xl">
          <Box as="summary" cursor="pointer" fontWeight="semibold">Model assumptions and limits</Box>
          <Stack gap="3" mt="3" color="fg.muted" fontSize="sm">
            <Text>At full scale, the notebook assigns annual customs revenue losses of 140 billion dollars for input tariffs and 90 billion dollars for goods with few domestic substitutes. Those losses start in 2027. We use the notebook’s price coefficients to calculate the final price gap, then apply two-thirds of the adjustment in 2027 and the rest in 2028. The two-year split is a scenario assumption. Federal Reserve researchers found that tariff increases took months to reach shoppers. <Link href="https://www.federalreserve.gov/econres/notes/feds-notes/the-slow-climb-how-tariffs-gradually-raised-retail-prices-in-2025-20260305.html" color="teal.fg" textDecoration="underline">Federal Reserve retail-price study</Link></Text>
            <Text>Basket savings build over those same two years. The model adds a temporary demand boost as households gain room to spend. The supply boost from cheaper inputs starts in 2027. Both channels leave real output above its previous path in the full-repeal scenario.</Text>
            <Text>We use Chapter 1’s Treasury refinancing model and its central debt sensitivity. Changes in expected debt can affect the 10-year yield before implementation. The separate confidence adjustment stays at zero. All scenarios share the short-term yield path.</Text>
            <Text>We hold any retained targeted duties outside these changes. The sliders use illustrative revenue and price coefficients from the notebook. To estimate a specific policy, we would need a dated tariff schedule, product-level imports, and estimates of price pass-through and substitution.</Text>
          </Stack>
        </Box>
        <Box as="details" maxW="4xl">
          <Box as="summary" cursor="pointer" fontWeight="semibold">What if trading partners lift retaliatory tariffs?</Box>
          <Stack gap="3" mt="3" color="fg.muted" fontSize="sm">
            <Text>Trading partners could reopen markets for U.S. exports. We would match each partner’s dated duty changes to the products it targeted, weight those products by what U.S. producers exported before retaliation, and estimate how buyers respond to the lower duties. The scenario would use the share of affected export exposure that partners reopen. In the 2018–2019 agricultural episode, China accounted for about 95% of the estimated export losses from retaliation. <Link href="https://www.ers.usda.gov/media/8989/err-304.pdf?v=30126#page=23" color="teal.fg" textDecoration="underline">U.S. Department of Agriculture analysis</Link></Text>
            <Text>The current projection models U.S. tariff changes. We would need a dated partner-by-product dataset to estimate a rollback abroad. An export estimate would also need a separate analysis before we could translate it into household income or federal revenue. <Link href="https://www.usitc.gov/applications/dataweb/about" color="teal.fg" textDecoration="underline">U.S. export data</Link> · <Link href="https://ttd.wto.org/en/download" color="teal.fg" textDecoration="underline">World Trade Organization tariff data</Link></Text>
          </Stack>
        </Box>
      </Stack>
      <PageNavigation page={1} />
    </Container>
  );
}
