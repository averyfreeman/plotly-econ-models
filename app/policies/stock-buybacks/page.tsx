import type { Metadata } from "next";
import { Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { BuybackProjection } from "@/src/components/buyback-projection";
import { PageNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = { title: "Redirect Corporate Buybacks" };

export default function StockBuybacksPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Redirect Corporate Buybacks</Heading>
          <Text fontSize="lg">When a publicly traded company buys back its own stock on the open market, it pays shareholders who sell. We can restrict those purchases and see where that cash could go instead. The notebook lets firms invest, pay dividends, or keep the cash. It adds a tax on retained profits to test what happens when keeping the cash gets more expensive.</Text>
          <Text>The Securities and Exchange Commission’s Rule 10b-18 gives qualifying repurchases a voluntary safe harbor from certain market-manipulation liability. Restricting open-market purchases would require a separate policy choice. Federal law already applies an excise tax to certain corporate buybacks. <Link href="https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions/division-trading-markets-answers-frequently-asked-questions-concerning-rule-10b-18-safe-harbor" color="teal.fg" textDecoration="underline">SEC guide to Rule 10b-18</Link> · <Link href="https://www.irs.gov/irb/2025-51_IRB" color="teal.fg" textDecoration="underline">IRS guidance on the buyback excise tax</Link></Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the buyback and retained-profit discussion in the Jupyter policy narrative and model.</Text>
        </Stack>

        <BuybackProjection />

        <Stack as="section" aria-labelledby="buyback-limits" gap="3" maxW="4xl">
          <Heading as="h2" id="buyback-limits" size="xl">What would reach working families?</Heading>
          <Text>If companies put more cash into productive facilities and equipment, we can gain capacity to make more of what we use. The chapter estimates the dollars that could move into investment. To estimate how much working families gain, we would need to measure where firms invest, how their hiring and pay respond, and who receives the dividends.</Text>
        </Stack>
      </Stack>
      <PageNavigation page={5} />
    </Container>
  );
}
