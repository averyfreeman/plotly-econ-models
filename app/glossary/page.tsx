import type { Metadata } from "next";
import { Box, Container, Heading, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { PageNavigation } from "@/src/components/site-navigation";
import { policyGlossary } from "@/src/data/policy-glossary";
import { policyLimits, simulatePolicy, type PolicyInput, type ProjectionRow } from "@/src/data/policy-model";
import { destinations } from "@/src/data/navigation";

export const metadata: Metadata = { title: "Policy Glossary" };

const finalRow = (rows: ProjectionRow[]) => rows[rows.length - 1];
const baseline = finalRow(simulatePolicy());

const outputs = [
  ["additionalTaxRevenue", "tax_rev", "Additional federal tax revenue", "billion dollars per year"],
  ["primaryDeficit", "primary_deficit", "Federal deficit before interest", "billion dollars per year"],
  ["netInterest", "net_interest", "Interest on public debt", "billion dollars per year"],
  ["totalDeficitBillions", "Total_Deficit_B", "Total federal deficit", "billion dollars per year"],
  ["debt", "debt", "Public debt", "billion dollars"],
  ["gdp", "gdp", "Economic output at current prices", "billion dollars"],
  ["debtToGdpPct", "Debt_to_GDP", "Public debt as a share of economic output", "percentage points"],
  ["realGrowthPct", "g_real_pct", "Real economic growth", "percentage points"],
  ["inflationPct", "pi", "Inflation rate", "percentage points"],
  ["effectiveRatePct", "r_eff_pct", "Effective federal interest rate", "percentage points"],
  ["bottom60ReliefBillionsPerYear", "Bottom60_Relief_B", "Group-wide change in disposable income", "billion dollars per year"],
  ["perHouseholdReliefUsdPerYear", "Per_Household_Relief_USD", "Average change in disposable income per household", "dollars per year"],
] as const;

const equationTerms = [
  ["pi_shock", "The change the model applies to inflation before it enforces a minimum inflation rate."],
  ["supply_tfp_boost", "The change in real growth the model attributes to productive capacity."],
  ["demand_multiplier_boost", "The change in real growth the model attributes to household spending."],
  ["bottom60_relief", "The annual change in disposable income across the lower 60% of households by income."],
  ["tariff_static_loss", "The annual tariff revenue the model subtracts after a repeal."],
  ["program_outlays", "Annual federal spending the policy adds to the baseline."],
] as const;

const formatDelta = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3, signDisplay: "exceptZero" });

function ResultList({ row }: { row: ProjectionRow }) {
  return (
    <SimpleGrid as="dl" columns={{ base: 1, md: 2 }} gap="3" mt="3">
      {outputs.map(([field, variable, label, unit]) => {
        const delta = row[field] - baseline[field];
        const value = delta !== 0 && Math.abs(delta) < 0.001 ? (delta > 0 ? "+<0.001" : "−<0.001") : formatDelta.format(delta);
        return (
          <Box key={field} borderBottomWidth="1px" pb="2">
            <Text as="dt" fontSize="sm">{label} <Box as="code" fontSize="xs" color="fg.muted" overflowWrap="anywhere">({variable})</Box></Text>
            <Text as="dd" fontWeight="semibold">{value} {unit}</Text>
          </Box>
        );
      })}
    </SimpleGrid>
  );
}

export default function GlossaryPage() {
  const keys = Object.keys(policyGlossary) as PolicyInput[];
  return (
    <Container as="main" maxW="6xl" py={{ base: 8, md: 12 }}>
      <Stack gap="6">
        <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Policy Glossary</Heading>
        <Text maxW="4xl">For each policy, we show what we can change, how the model applies it, and what changes by 2036. Each example turns one input up to its stated maximum and leaves the others off. Paired examples turn on both named inputs. Every result compares with the same baseline, where all policy inputs start at zero.</Text>
        <Text maxW="4xl" color="fg.muted">A difference from 2% to 3% is one percentage point. The household figures use the lower 60% of U.S. households by income because the model lacks estimates by net worth. A gain leaves the group more to spend or save. A loss leaves less. We divide group-wide income changes by an assumed 78 million households to estimate the average.</Text>
        <Text maxW="4xl" color="fg.muted">The model phases in structural changes at one-third strength in 2027, two-thirds in 2028, and full strength in 2029. Each entry identifies the effects that use that schedule. The figures below come from the supplied Jupyter equations. Chapter 1 adds Treasury refinancing. Chapter 2 uses that financing model and phases the tariff price adjustment and household demand effects over 2027 and 2028.</Text>
        <Box as="details" p="4" borderWidth="1px" borderRadius="lg">
          <Box as="summary" cursor="pointer" fontWeight="semibold">Common terms in the model equations</Box>
          <Stack as="dl" gap="3" mt="3">
            {equationTerms.map(([variable, meaning]) => (
              <Box key={variable}>
                <Box as="dt" fontFamily="mono" overflowWrap="anywhere">{variable}</Box>
                <Text as="dd" color="fg.muted">{meaning}</Text>
              </Box>
            ))}
          </Stack>
        </Box>
        <SimpleGrid as="nav" aria-label="Glossary entries" columns={{ base: 1, md: 2 }} gapX="5" gapY="2">
          {keys.map((key) => <Link key={key} href={`#${key}`} color="teal.fg">{policyGlossary[key].title}</Link>)}
        </SimpleGrid>
        {keys.map((key) => {
          const entry = policyGlossary[key];
          const overrides = { [key]: policyLimits[key] };
          const isolated = finalRow(simulatePolicy(overrides));
          const paired = entry.paired && finalRow(simulatePolicy({ ...overrides, ...entry.paired.inputs }));
          return (
            <Stack as="section" key={key} id={key} gap="3" p={{ base: 4, md: 6 }} borderWidth="1px" borderRadius="xl" bg="bg.panel">
              <Heading as="h2" size="lg">{entry.title}</Heading>
              <Text>{entry.description}</Text>
              <Text><Box as="code" color="teal.fg" overflowWrap="anywhere">{key}</Box> · {entry.range}</Text>
              <Text color="fg.muted">{entry.effect}</Text>
              {(key === "selective_post_2001_tax_revert" || key === "blanket_post_2001_tax_revert") &&
                <Link asChild color="teal.fg"><NextLink href={destinations[0].href}>Compare both options in Chapter 1</NextLink></Link>}
              {(key === "repeal_input_tariffs_pct" || key === "repeal_noncompeting_tariffs_pct") &&
                <Link asChild color="teal.fg"><NextLink href={destinations[1].href}>Explore tariff reform in Chapter 2</NextLink></Link>}
              {(key === "federal_starter_home_capex" || key === "federal_zoning_preemption") &&
                <Link asChild color="teal.fg"><NextLink href={destinations[2].href}>Compare housing investment and zoning reform in Chapter 3</NextLink></Link>}
              {key === "fednow_retail_mandate_pct" &&
                <Link asChild color="teal.fg"><NextLink href={destinations[3].href}>Explore retail payment fee savings in Chapter 4</NextLink></Link>}
              {key === "concentration_trigger_n" &&
                <Link asChild color="teal.fg"><NextLink href={destinations[4].href}>Compare meatpacking concentration tests in Chapter 5</NextLink></Link>}
              {(key === "open_market_buyback_ban" || key === "undistributed_profits_tax_rate") &&
                <Text>Chapter 6 models the cash allocation and gross dividend receipts. <Link asChild color="teal.fg"><NextLink href={destinations[5].href}>Compare the buyback scenarios</NextLink></Link></Text>}
              {(key === "k12_and_free_college_outlay" || key === "luxury_ed_and_top2_tax_offset") &&
                <Text>Chapter 7 varies tuition savings and uses an independent tax receipt input that starts at zero. <Link asChild color="teal.fg"><NextLink href={destinations[6].href}>Explore the education scenarios</NextLink></Link></Text>}
              <Box as="details">
                <Box as="summary" cursor="pointer" fontWeight="semibold">2036 changes with this policy alone</Box>
                <ResultList row={isolated} />
              </Box>
              {entry.paired && paired && (
                <Box as="details">
                  <Box as="summary" cursor="pointer" fontWeight="semibold">{entry.paired.label}</Box>
                  <ResultList row={paired} />
                </Box>
              )}
            </Stack>
          );
        })}
      </Stack>
      <PageNavigation page={7} />
    </Container>
  );
}
