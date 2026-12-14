import type { Metadata } from "next";
import { Box, Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { RetailPaymentsProjection } from "@/src/components/retail-payments-projection";
import { PageNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = { title: "Give Shoppers a Lower-Cost Way to Pay" };

export default function RetailPaymentsPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Give Shoppers a Lower-Cost Way to Pay</Heading>
          <Text fontSize="lg">We could give shoppers the option to pay stores directly from their bank accounts. A merchant that pays a lower fee can cut prices for shoppers, keep the savings, or do some of each. We can test how much would reach working families as stores and shoppers adopt the option.</Text>
          <Text>FedNow already lets participating banks and credit unions settle instant payments. This proposal would add a consistent retail checkout option through banks and payment providers, with clear fees and protections for errors and scams. Brazil’s Pix offers an example of broad adoption. Brazil’s central bank says much of the substitution came from cash, so we model avoided card fees only on spending that moves from cards. <Link href="https://www.federalreserve.gov/paymentsystems/fednow_faq.htm" color="teal.fg" textDecoration="underline">Federal Reserve FedNow guide</Link> · <Link href="https://www.bcb.gov.br/en/pressdetail/2640/nota" color="teal.fg" textDecoration="underline">Brazil’s central bank on Pix</Link></Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the Jupyter discussion of card fees and instant payments in <Box as="code">policy-narrative_3.md</Box>.</Text>
        </Stack>

        <RetailPaymentsProjection />

        <Stack as="section" aria-labelledby="payment-limits" gap="3" maxW="4xl">
          <Heading as="h2" id="payment-limits" size="xl">What would determine who benefits?</Heading>
          <Text>Lower payment costs give stores room to lower prices. In a Federal Reserve Bank of Richmond survey after U.S. debit interchange regulation, few merchants reported cutting prices. That reform differs from adding a competing checkout option, but it shows why the model lets us vary how much retailers pass on. <Link href="https://www.richmondfed.org/publications/research/economic_brief/2015/eb_15-12" color="teal.fg" textDecoration="underline">Richmond Fed merchant survey</Link></Text>
          <Text>To estimate the net effect, we would need to measure merchant integration costs, rollout spending, changes in fraud and dispute costs, and what households give up if they use cards less often. That includes rewards and access to short-term credit. The chapter estimates gross fee savings and price effects under the chosen assumptions. Federal budget, inflation, and growth effects remain open. <Link href="https://www.bostonfed.org/publications/research-department-working-paper/2020/distributional-effects-payment-card-pricing-merchant-cost-pass-through-united-states-canada.aspx" color="teal.fg" textDecoration="underline">Boston Fed research on who bears payment costs</Link></Text>
        </Stack>
      </Stack>
      <PageNavigation page={3} />
    </Container>
  );
}
