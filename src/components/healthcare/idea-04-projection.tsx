"use client";

import { Box, Card, Heading, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import {
  HEALTHCARE_PRICE_YEAR,
  WORKING_FAMILY_HOUSEHOLDS_MILLIONS,
  simplifiedCodingModel,
} from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea04Projection() {
  const [reductionPct, setReductionPct] = useState(55);
  const result = simplifiedCodingModel(reductionPct);
  const palette = useChartPalette();
  const chartTitle = "Provider billing cost per encounter: granular CPT vs. payment groups";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Working-family savings (income proxy)</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              {dollars.format(result.workingFamilySavingsPerHousehold)} / yr
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative pass-through across {WORKING_FAMILY_HOUSEHOLDS_MILLIONS}M lower-60% households ({HEALTHCARE_PRICE_YEAR} dollars).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Provider billing savings</Text>
            <Heading as="p" size="2xl" mt="1">${result.totalAnnualSavingsBillions.toFixed(1)}B / yr</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Collapses ~47 surgical billable events into 1 standardized payment group + complication add-on.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Billing workforce transition (trade-off)</Text>
            <Heading as="p" size="2xl" mt="1" color="orange.fg">
              ~{Math.round(result.estimatedAdminRolesInTransitionThousands)}k roles
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative revenue-cycle/coding FTEs requiring funded retraining guarantees (see Idea 10).
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea04-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea04-controls" size="xl">Adjust billing-overhead reduction</Heading>
        <PolicySlider
          label="Reduction in provider billing & insurance-related (BIR) cost per encounter"
          value={reductionPct}
          min={25}
          max={75}
          step={5}
          onChange={setReductionPct}
        />
      </Stack>

      <Stack as="section" aria-labelledby="idea04-chart" gap="4" minW="0">
        <Heading as="h2" id="idea04-chart" size="xl">Encounter billing cost comparison</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Baseline granular billing",
                  x: result.rows.map(r => r.encounter),
                  y: result.rows.map(r => r.baselineBillingCost),
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Baseline: $%{y:,.2f} / encounter<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Standardized payment groups",
                  x: result.rows.map(r => r.encounter),
                  y: result.rows.map(r => r.simplifiedBillingCost),
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Simplified: $%{y:,.2f} / encounter<extra></extra>",
                },
              ]}
              layout={{
                barmode: "group",
                yaxis: { title: { text: `Billing cost per encounter (${HEALTHCARE_PRICE_YEAR}$)` }, tickprefix: "$", automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.25 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Encounter billing cost table">
          <Table.Root size="sm" striped minW="580px">
            <Table.Caption captionSide="top">Empirical baseline encounter billing costs vs. standardized payment groups ({HEALTHCARE_PRICE_YEAR} dollars)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Encounter type</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Baseline BIR cost</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Simplified cost</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Illustrative volume</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Annual savings</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {result.rows.map(row => (
                <Table.Row key={row.encounter}>
                  <Table.Cell as="th" scope="row">{row.encounter}</Table.Cell>
                  <Table.Cell textAlign="end">${row.baselineBillingCost.toFixed(2)}</Table.Cell>
                  <Table.Cell textAlign="end">${row.simplifiedBillingCost.toFixed(2)}</Table.Cell>
                  <Table.Cell textAlign="end">{row.annualVolumeMillions}M / yr</Table.Cell>
                  <Table.Cell textAlign="end" color="teal.fg">${row.annualSavingsBillions.toFixed(1)}B</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
