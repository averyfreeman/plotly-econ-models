"use client";

import { Box, Card, Heading, NativeSelect, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import {
  HEALTHCARE_PRICE_YEAR,
  WORKING_FAMILY_HOUSEHOLDS_MILLIONS,
  transitionDividendModel,
} from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea10Projection() {
  const [annualSavingsBillions, setAnnualSavingsBillions] = useState(250);
  const [sunsetYears, setSunsetYears] = useState<5 | 8 | 10>(8);
  const rows = transitionDividendModel(annualSavingsBillions, sunsetYears);
  const year1 = rows[0];
  const year10 = rows[9];
  const palette = useChartPalette();
  const chartTitle = "10-year declining transition dividend allocation ($ billions/year)";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Year 1 working-family share (income proxy)</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              {dollars.format(year1.workingFamilyPerHousehold)} / yr
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Starts at 40% consumers/employers slice (lower 60% by income, {WORKING_FAMILY_HOUSEHOLDS_MILLIONS}M households, {HEALTHCARE_PRICE_YEAR}$).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Year 10 working-family share (post-sunset)</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              {dollars.format(year10.workingFamilyPerHousehold)} / yr
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Rises to 62.5% consumers/employers slice once incumbent transition payments taper to $0.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Year 1 incumbent &amp; workforce transition</Text>
            <Heading as="p" size="2xl" mt="1" color="orange.fg">
              ${(year1.providerTransitionBillions + year1.insurerPbmTransitionBillions).toFixed(1)}B
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              30% initial share (15% providers + 15% insurers/PBMs &amp; retraining), declining linearly to $0 by Year {sunsetYears}.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea10-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea10-controls" size="xl">Adjust simplification savings pool &amp; sunset horizon</Heading>
        <PolicySlider
          label="Steady-state annual simplification savings pool (illustrative)"
          value={annualSavingsBillions}
          min={100}
          max={400}
          step={25}
          format={v => `$${v}B / year`}
          onChange={setAnnualSavingsBillions}
        />
        <Box>
          <label htmlFor="sunset-years">Incumbent transition-dividend sunset horizon</label>
          <NativeSelect.Root maxW="18rem" mt="2">
            <NativeSelect.Field
              id="sunset-years"
              value={sunsetYears}
              onChange={e => setSunsetYears(Number(e.currentTarget.value) as 5 | 8 | 10)}
            >
              <option value={5}>5 years (fastest taper to households)</option>
              <option value={8}>8 years (default glide path)</option>
              <option value={10}>10 years (longest incumbent transition)</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
      </Stack>

      <Stack as="section" aria-labelledby="idea10-chart" gap="4" minW="0">
        <Heading as="h2" id="idea10-chart" size="xl">10-year allocation of simplification savings</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Consumers & employers",
                  x: rows.map(r => `Year ${r.year}`),
                  y: rows.map(r => r.consumersEmployersBillions),
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Consumers & employers: $%{y:,.1f}B<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Government (fiscal relief)",
                  x: rows.map(r => `Year ${r.year}`),
                  y: rows.map(r => r.governmentBillions),
                  marker: { color: palette.blue },
                  hovertemplate: "%{x}<br>Government: $%{y:,.1f}B<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Innovation fund (10%)",
                  x: rows.map(r => `Year ${r.year}`),
                  y: rows.map(r => r.innovationFundBillions),
                  marker: { color: palette.green },
                  hovertemplate: "%{x}<br>Innovation fund: $%{y:,.1f}B<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Provider compensation transition",
                  x: rows.map(r => `Year ${r.year}`),
                  y: rows.map(r => r.providerTransitionBillions),
                  marker: { color: palette.orange },
                  hovertemplate: "%{x}<br>Provider transition: $%{y:,.1f}B<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Insurer & PBM transition",
                  x: rows.map(r => `Year ${r.year}`),
                  y: rows.map(r => r.insurerPbmTransitionBillions),
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Insurer & PBM transition: $%{y:,.1f}B<extra></extra>",
                },
              ]}
              layout={{
                barmode: "stack",
                yaxis: { title: { text: `Annual allocation ($ billions, ${HEALTHCARE_PRICE_YEAR}$)` }, tickprefix: "$", ticksuffix: "B", automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.3 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="10-year transition dividend table">
          <Table.Root size="sm" striped minW="640px">
            <Table.Caption captionSide="top">Annual transition-dividend allocation summing to ${annualSavingsBillions}B/yr ({HEALTHCARE_PRICE_YEAR} dollars; baseline = $0)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Year</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Consumers / Emp.</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Government</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Provider trans.</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Insurer/PBM trans.</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Innovation fund</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Lower-60% / HH</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.map(row => (
                <Table.Row key={row.year}>
                  <Table.Cell as="th" scope="row">Year {row.year}</Table.Cell>
                  <Table.Cell textAlign="end">${row.consumersEmployersBillions.toFixed(1)}B</Table.Cell>
                  <Table.Cell textAlign="end">${row.governmentBillions.toFixed(1)}B</Table.Cell>
                  <Table.Cell textAlign="end">${row.providerTransitionBillions.toFixed(1)}B</Table.Cell>
                  <Table.Cell textAlign="end">${row.insurerPbmTransitionBillions.toFixed(1)}B</Table.Cell>
                  <Table.Cell textAlign="end">${row.innovationFundBillions.toFixed(1)}B</Table.Cell>
                  <Table.Cell textAlign="end" color="teal.fg">{dollars.format(row.workingFamilyPerHousehold)}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
