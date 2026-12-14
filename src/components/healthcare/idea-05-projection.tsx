"use client";

import { Box, Card, Heading, NativeSelect, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import { tieredPriorAuthModel } from "@/src/data/healthcare-model";

export function Idea05Projection() {
  const [tierAExemptPct, setTierAExemptPct] = useState(88);
  const [slaHours, setSlaHours] = useState<24 | 48 | 72>(48);
  const result = tieredPriorAuthModel(tierAExemptPct, slaHours);
  const palette = useChartPalette();
  const chartTitle = "Order volume share by prior-authorization tier: baseline vs. national standard";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Clinician admin time reduction</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              -{result.clinicianHoursSavedPct.toFixed(0)}%
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              From {result.baselineAdminHoursPer1000.toFixed(0)}h to {result.reformedAdminHoursPer1000.toFixed(0)}h per 1,000 orders.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Deemed-approval SLA ceiling</Text>
            <Heading as="p" size="2xl" mt="1">{slaHours} hours</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              No payer response within {slaHours}h automatically approves Tier C requests.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Low-value leakage risk (trade-off)</Text>
            <Heading as="p" size="2xl" mt="1" color="orange.fg">
              +{result.lowValueLeakageIndexPct.toFixed(2)}%
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative low-value utilization index if Tier A expands without periodic clinical guideline audits.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea05-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea05-controls" size="xl">Adjust Tier A exemption &amp; deemed-approval clock</Heading>
        <PolicySlider
          label="Tier A routine evidence-based services exempt from prior authorization"
          value={tierAExemptPct}
          min={75}
          max={92}
          step={1}
          onChange={setTierAExemptPct}
        />
        <Box>
          <label htmlFor="pa-sla">Tier C human-review deemed-approval SLA</label>
          <NativeSelect.Root maxW="18rem" mt="2">
            <NativeSelect.Field
              id="pa-sla"
              value={slaHours}
              onChange={e => setSlaHours(Number(e.currentTarget.value) as 24 | 48 | 72)}
            >
              <option value={24}>24 hours (strictest patient clock)</option>
              <option value={48}>48 hours (default standard)</option>
              <option value={72}>72 hours (extended complex review)</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
      </Stack>

      <Stack as="section" aria-labelledby="idea05-chart" gap="4" minW="0">
        <Heading as="h2" id="idea05-chart" size="xl">Service volume by authorization tier</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Fragmented baseline",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.baselineSharePct),
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Baseline share: %{y:.1f}%<extra></extra>",
                },
                {
                  type: "bar",
                  name: "4-tier national standard",
                  x: result.tiers.map(t => t.tier),
                  y: result.tiers.map(t => t.reformedSharePct),
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Reformed share: %{y:.1f}%<extra></extra>",
                },
              ]}
              layout={{
                barmode: "group",
                yaxis: { title: { text: "Share of clinical orders (%)" }, ticksuffix: "%", range: [0, 100], automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.25 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Prior authorization tier table">
          <Table.Root size="sm" striped minW="560px">
            <Table.Caption captionSide="top">Illustrative order shares and turnaround times under the 4-tier national standard</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Authorization tier</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Baseline share</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Reformed share</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Expected turnaround</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {result.tiers.map(row => (
                <Table.Row key={row.tier}>
                  <Table.Cell as="th" scope="row">{row.tier}</Table.Cell>
                  <Table.Cell textAlign="end">{row.baselineSharePct.toFixed(1)}%</Table.Cell>
                  <Table.Cell textAlign="end">{row.reformedSharePct.toFixed(1)}%</Table.Cell>
                  <Table.Cell textAlign="end">
                    {row.avgTurnaroundHours === 0 ? "Instant (no PA)" : row.avgTurnaroundHours < 1 ? "Seconds (API)" : `~${row.avgTurnaroundHours.toFixed(0)}h (SLA)`}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
