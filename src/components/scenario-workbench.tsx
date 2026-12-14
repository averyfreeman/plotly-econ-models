"use client";

import {
  Badge,
  Box,
  Card,
  Container,
  Flex,
  Grid,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Table,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import type { Data, Layout } from "plotly.js";
import { ResponsiveChart, useChartPalette } from "./responsive-chart";
import type { Scenario } from "../data/scenario-types";

const policyLabels: Record<string, string> = {
  irs_high_end_audit_capture: "IRS high-end audit capture",
  repeal_stepped_up_basis: "Stepped-up basis repeal",
  curb_grat_dynasty_trusts: "GRAT / dynasty-trust reform",
  wealth_or_unrealized_gains_tax: "Wealth / unrealized-gains tax",
  selective_post_2001_tax_revert: "Selective post-2001 tax reversion",
  blanket_post_2001_tax_revert: "Blanket post-2001 tax reversion",
  repeal_input_tariffs_pct: "Input tariff repeal",
  repeal_noncompeting_tariffs_pct: "Non-competing tariff repeal",
  high_skill_immigration_boost: "High-skill immigration boost",
  federal_basic_rd_grants: "Federal basic R&D grants",
  concentration_trigger_n: "Market concentration trigger",
  public_option_utilities_pct: "Public utility option",
  fednow_retail_mandate_pct: "FedNow retail mandate",
  federal_starter_home_capex: "Starter-home capital spending",
  federal_zoning_preemption: "Zoning preemption",
  open_market_buyback_ban: "Open-market buyback ban",
  undistributed_profits_tax_rate: "Undistributed-profits tax rate",
  k12_and_free_college_outlay: "K-12 and free-college outlay",
  luxury_ed_and_top2_tax_offset: "Education / top-2% tax offset",
};

const percentFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const dollarFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

function formatBillions(value: number) {
  return `$${percentFormatter.format(value)}B`;
}

function policyValue(key: string, value: number) {
  if (key === "concentration_trigger_n") return `N=${value}`;
  if (key.endsWith("_pct") || key.endsWith("_rate")) {
    return `${percentFormatter.format(value * 100)}%`;
  }
  return `$${dollarFormatter.format(value)}B/year`;
}

function MetricCard({
  label,
  value,
  detail,
  accent = "teal.fg",
}: {
  label: string;
  value: string;
  detail: string;
  accent?: string;
}) {
  return (
    <Card.Root bg="bg.panel" borderColor="border" borderRadius="xl" shadow="sm">
      <Card.Body p={{ base: 4, md: 5 }}>
        <Stack gap="2">
          <Text color="fg.muted" fontSize="xs" fontWeight="700" letterSpacing="0.08em" textTransform="uppercase">
            {label}
          </Text>
          <Heading color={accent} fontSize={{ base: "2xl", md: "3xl" }} fontWeight="650" lineHeight="1.1">
            {value}
          </Heading>
          <Text color="fg.muted" fontSize="sm">{detail}</Text>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
}

function ChartPanel({
  title,
  description,
  data,
  layout,
  label,
}: {
  title: string;
  description: string;
  data: Data[];
  layout: Partial<Layout>;
  label: string;
}) {
  return (
    <Card.Root bg="bg.panel" borderColor="border" borderRadius="xl" shadow="sm" minW="0">
      <Card.Header pb="0">
        <Heading fontSize="lg" fontWeight="650" color="fg">{title}</Heading>
        <Text color="fg.muted" fontSize="sm" mt="1">{description}</Text>
      </Card.Header>
      <Card.Body pt="2" px={{ base: 2, md: 4 }}>
        <ResponsiveChart data={data} layout={layout} label={label} />
      </Card.Body>
    </Card.Root>
  );
}

function ScenarioView({ scenario, baseline }: { scenario: Scenario; baseline: Scenario }) {
  const palette = useChartPalette();
  const ending = scenario.series.at(-1);
  const baseEnding = baseline.series.at(-1);
  if (!ending || !baseEnding) return null;

  const years = scenario.series.map((row) => row.year);
  const baselineDebt = baseline.series.map((row) => row.debtToGdpPct);
  const delta = ending.debtToGdpPct - baseEnding.debtToGdpPct;
  const activePolicies = Object.entries(scenario.overrides).filter(([, value]) => value !== 0);

  const debtData: Data[] = [
    ...(scenario.id === baseline.id
      ? []
      : [{
          type: "scatter" as const,
          mode: "lines" as const,
          name: "Supplied all-off baseline",
          x: years,
          y: baselineDebt,
          line: { color: palette.gray, width: 2, dash: "dash" as const },
          hovertemplate: "%{x}: %{y:.1f}%<extra>Supplied all-off baseline</extra>",
        }]),
    {
      type: "scatter",
      mode: "lines+markers",
      name: scenario.name,
      x: years,
      y: scenario.series.map((row) => row.debtToGdpPct),
      line: { color: palette.teal, width: 3 },
      marker: { size: 5 },
      hovertemplate: "%{x}: %{y:.1f}%<extra>Debt-to-GDP</extra>",
    },
  ];

  const rateData: Data[] = [
    {
      type: "scatter",
      mode: "lines+markers",
      name: "Real GDP growth",
      x: years,
      y: scenario.series.map((row) => row.realGrowthPct),
      line: { color: palette.green, width: 2.5 },
      hovertemplate: "%{x}: %{y:.2f}%<extra>Real GDP growth</extra>",
    },
    {
      type: "scatter",
      mode: "lines+markers",
      name: "Effective interest rate",
      x: years,
      y: scenario.series.map((row) => row.effectiveRatePct),
      line: { color: palette.orange, width: 2.5 },
      hovertemplate: "%{x}: %{y:.2f}%<extra>Effective interest rate</extra>",
    },
  ];

  const reliefData: Data[] = [
    {
      type: "bar",
      name: "Aggregate bottom-60% relief",
      x: years,
      y: scenario.series.map((row) => row.bottom60ReliefBillionsPerYear),
      marker: { color: palette.blue },
      hovertemplate: "%{x}: $%{y:,.1f}B/year<extra>Aggregate relief</extra>",
    },
    {
      type: "scatter",
      mode: "lines+markers",
      name: "Approx. per household",
      x: years,
      y: scenario.series.map((row) => row.perHouseholdReliefUsdPerYear),
      yaxis: "y2",
      line: { color: palette.orange, width: 2.5 },
      marker: { size: 5 },
      hovertemplate: "%{x}: $%{y:,.0f}/year<extra>Approx. per household</extra>",
    },
  ];

  const sharedAxis = {
    automargin: true,
    tickfont: { size: 10 },
  };

  return (
    <Stack gap={{ base: 5, md: 7 }}>
      <Flex direction={{ base: "column", md: "row" }} justify="space-between" gap="3" align={{ base: "start", md: "center" }}>
        <Box>
          <Heading size="md" color="fg">{scenario.name}</Heading>
          <Text color="fg.muted" mt="1">{scenario.description}</Text>
        </Box>
        <Badge colorPalette="teal" variant="subtle" px="3" py="1.5" borderRadius="full">
          Deterministic snapshot · 2026–2036
        </Badge>
      </Flex>

      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
        <MetricCard
          label="2036 debt / GDP"
          value={`${percentFormatter.format(ending.debtToGdpPct)}%`}
          detail="Public debt relative to nominal GDP"
        />
        <MetricCard
          label="Change vs all-off"
          value={`${delta > 0 ? "+" : ""}${percentFormatter.format(delta)} percentage points`}
          detail="Difference in 2036 debt / GDP"
          accent={delta <= 0 ? "green.fg" : "red.fg"}
        />
        <MetricCard
          label="Annual bottom-60% relief"
          value={formatBillions(ending.bottom60ReliefBillionsPerYear)}
          detail="Aggregate disposable-income change in 2036"
          accent="blue.fg"
        />
        <MetricCard
          label="Approx. per household"
          value={`$${dollarFormatter.format(ending.perHouseholdReliefUsdPerYear)}`}
          detail="Per year, using supplied 78M household denominator"
          accent="orange.fg"
        />
      </SimpleGrid>

      <Grid templateColumns={{ base: "1fr", xl: "repeat(2, minmax(0, 1fr))" }} gap="4">
        <ChartPanel
          title="Public debt relative to GDP"
          description="Selected scenario compared with the supplied all-off path."
          data={debtData}
          layout={{
            xaxis: { ...sharedAxis, title: { text: "Year" }, tickmode: "linear", dtick: 2 },
            yaxis: { ...sharedAxis, title: { text: "Debt / GDP (%)" } },
            legend: { orientation: "h", y: -0.23, x: 0 },
          }}
          label={`Public debt relative to GDP for ${scenario.name}`}
        />
        <ChartPanel
          title="Growth and financing conditions"
          description="Real GDP growth and the effective interest rate used by the supplied model."
          data={rateData}
          layout={{
            xaxis: { ...sharedAxis, title: { text: "Year" }, tickmode: "linear", dtick: 2 },
            yaxis: { ...sharedAxis, title: { text: "Annual rate (%)" } },
            legend: { orientation: "h", y: -0.23, x: 0 },
          }}
          label={`Real growth and effective interest rate for ${scenario.name}`}
        />
        <ChartPanel
          title="Bottom-60% income support"
          description="Aggregate modeled relief and the supplied per-household calculation."
          data={reliefData}
          layout={{
            xaxis: { ...sharedAxis, title: { text: "Year" }, tickmode: "linear", dtick: 2 },
            yaxis: { ...sharedAxis, title: { text: "$ billions / year" }, rangemode: "tozero" },
            yaxis2: {
              title: { text: "$ / household / year" },
              overlaying: "y",
              side: "right",
              showgrid: false,
              automargin: true,
            },
            legend: { orientation: "h", y: -0.23, x: 0 },
            barmode: "group",
          }}
          label={`Bottom-60 percent income support for ${scenario.name}`}
        />

        <Card.Root bg="bg.panel" borderColor="border" borderRadius="xl" shadow="sm">
          <Card.Header>
            <Heading fontSize="lg" fontWeight="650" color="fg">Active policy inputs</Heading>
            <Text color="fg.muted" fontSize="sm" mt="1">Values copied from the notebook preset.</Text>
          </Card.Header>
          <Card.Body pt="0">
            {activePolicies.length === 0 ? (
              <Text color="fg.muted" fontSize="sm">All modeled policy inputs are off in the supplied baseline.</Text>
            ) : (
              <Stack as="ul" gap="3" listStyle="none" m="0" p="0">
                {activePolicies.map(([key, value]) => (
                  <Flex as="li" key={key} justify="space-between" gap="4" borderBottomWidth="1px" borderColor="border.subtle" pb="2">
                    <Text color="fg" fontSize="sm">{policyLabels[key] ?? key}</Text>
                    <Text color="teal.fg" fontSize="sm" fontWeight="700" whiteSpace="nowrap">{policyValue(key, value)}</Text>
                  </Flex>
                ))}
              </Stack>
            )}
          </Card.Body>
        </Card.Root>
      </Grid>

      <Card.Root bg="bg.panel" borderColor="border" borderRadius="xl" shadow="sm">
        <Card.Header pb="2">
          <Heading fontSize="lg" fontWeight="650" color="fg">Annual output table</Heading>
          <Text color="fg.muted" fontSize="sm" mt="1">Values shown to one decimal place where applicable.</Text>
        </Card.Header>
        <Card.Body pt="0" overflowX="auto" minW="0">
          <Table.Root size="sm" variant="outline" minW="760px">
            <Table.Header>
              <Table.Row bg="bg.subtle">
                <Table.ColumnHeader>Year</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Debt / GDP</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Real growth</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Effective rate</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Relief / year</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Per household / year</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {scenario.series.map((row) => (
                <Table.Row key={row.year}>
                  <Table.Cell fontWeight="600">{row.year}</Table.Cell>
                  <Table.Cell textAlign="end">{percentFormatter.format(row.debtToGdpPct)}%</Table.Cell>
                  <Table.Cell textAlign="end">{percentFormatter.format(row.realGrowthPct)}%</Table.Cell>
                  <Table.Cell textAlign="end">{percentFormatter.format(row.effectiveRatePct)}%</Table.Cell>
                  <Table.Cell textAlign="end">{formatBillions(row.bottom60ReliefBillionsPerYear)}</Table.Cell>
                  <Table.Cell textAlign="end">${dollarFormatter.format(row.perHouseholdReliefUsdPerYear)}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Card.Body>
      </Card.Root>

      <Card.Root bg="bg.muted" borderColor="border" borderRadius="xl">
        <Card.Body p={{ base: 4, md: 5 }}>
          <Stack gap="3">
            <Heading fontSize="md" color="fg">Model notes</Heading>
            <Text color="fg.muted" fontSize="sm">
              This is an illustrative deterministic scenario model, not an official forecast or a validated causal estimate. The per-household figure divides aggregate bottom-60% relief by the supplied 78 million-household assumption.
            </Text>
            <Text color="fg.muted" fontSize="sm">
              The app displays a static snapshot of the supplied notebook model. Updating the notebook does not automatically update this frontend data.
            </Text>
            <HStack gap="2" flexWrap="wrap">
              <Badge variant="outline" colorPalette="gray">Snapshot: 2026-12-08</Badge>
              <Badge variant="outline" colorPalette="gray">Years: 2026–2036</Badge>
              <Badge variant="outline" colorPalette="gray">No live data source</Badge>
            </HStack>
          </Stack>
        </Card.Body>
      </Card.Root>
    </Stack>
  );
}

export function ScenarioWorkbench({ scenarios }: { scenarios: Scenario[] }) {
  const [activeId, setActiveId] = useState("full-package");
  const selectedScenario = scenarios.find((scenario) => scenario.id === activeId) ?? scenarios[0];
  const baseline = scenarios.find((scenario) => scenario.id === "baseline");

  if (!selectedScenario || !baseline) {
    return (
      <Container maxW="5xl" py="16">
        <Text role="alert">The scenario snapshot is missing its baseline or scenario data.</Text>
      </Container>
    );
  }

  return (
    <Box minH="100vh" bg="bg.subtle">
      <Container maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 6, md: 10 }}>
        <Stack gap={{ base: 6, md: 8 }}>
          <Flex justify="space-between" align="start" gap="6" wrap="wrap">
            <Box maxW="760px">
              <HStack gap="2" mb="3">
                <Badge colorPalette="teal" variant="solid" px="3" py="1" borderRadius="full">Prototype</Badge>
                <Text color="fg.muted" fontSize="sm">Economic policy scenario lab</Text>
              </HStack>
              <Heading as="h1" size="2xl" color="fg" letterSpacing="-0.035em">
                Explore the model outcomes
              </Heading>
              <Text color="fg.muted" fontSize={{ base: "md", md: "lg" }} mt="3" maxW="700px">
                Compare supplied policy packages across debt, growth, financing costs, and modeled household relief.
              </Text>
            </Box>
            <Stack align={{ base: "start", md: "end" }} gap="1">
              <Text color="fg" fontSize="sm" fontWeight="700">BASE MODEL SNAPSHOT</Text>
              <Text color="fg.muted" fontSize="sm">Deterministic · 2026–2036</Text>
            </Stack>
          </Flex>

          <Card.Root bg="bg.panel" borderColor="border" borderRadius="xl" shadow="sm">
            <Card.Body p={{ base: 4, md: 5 }}>
              <Text color="fg.muted" fontSize="sm" lineHeight="1.7">
                Choose a supplied preset to inspect its annual path. Results reproduce the equations and assumptions in the accompanying notebook snapshot; they do not establish a causal effect or an official budget forecast.
              </Text>
            </Card.Body>
          </Card.Root>

          <Tabs.Root
            value={selectedScenario.id}
            onValueChange={({ value }) => setActiveId(value)}
            colorPalette="teal"
            variant="plain"
          >
            <Text id="scenario-selector-label" fontWeight="semibold" mb="2">
              Choose one scenario
            </Text>
            <Tabs.List
              aria-labelledby="scenario-selector-label"
              bg="bg.panel"
              borderWidth="1px"
              borderRadius="xl"
              p="2"
              gap="2"
              flexWrap="wrap"
              w="100%"
            >
              {scenarios.map((scenario) => (
                <Tabs.Trigger
                  key={scenario.id}
                  value={scenario.id}
                  whiteSpace="normal"
                  textAlign="start"
                  px={{ base: 3, md: 4 }}
                  bg="bg.panel"
                  color="fg"
                  borderWidth="1px"
                  borderColor="border"
                  borderRadius="lg"
                  _hover={{ bg: "bg.muted" }}
                  _selected={{
                    color: "teal.contrast",
                    bg: "teal.solid",
                    borderColor: "teal.solid",
                    _hover: { bg: "teal.solid" },
                  }}
                  _focusVisible={{ outline: "2px solid", outlineColor: "teal.focusRing", outlineOffset: "2px" }}
                >
                  {scenario.name}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <Tabs.Content value={selectedScenario.id} px="0" pt={{ base: 5, md: 7 }}>
              <ScenarioView scenario={selectedScenario} baseline={baseline} />
            </Tabs.Content>
          </Tabs.Root>

          <Text color="fg.muted" fontSize="xs" textAlign="center" pt="2">
            Prototype front end · Plotly charts · Chakra UI · independent static scenario data
          </Text>
        </Stack>
      </Container>
    </Box>
  );
}
