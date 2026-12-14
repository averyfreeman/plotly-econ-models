"use client";

import { Box, Card, Heading, NativeSelect, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import {
  HEALTHCARE_PRICE_YEAR,
  type ShoppableProcedureId,
  canonicalBundleModel,
  shoppableProcedures,
} from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea03Projection() {
  const [procedureId, setProcedureId] = useState<ShoppableProcedureId>("knee-replacement");
  const [compressionPct, setCompressionPct] = useState(18);
  const result = canonicalBundleModel(procedureId, compressionPct);
  const palette = useChartPalette();
  const chartTitle = `${result.procedure.label}: fragmented baseline vs. canonical all-in bundle`;

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Single-episode savings</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">{dollars.format(result.episodeSavings)}</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Single-patient example ({HEALTHCARE_PRICE_YEAR} dollars); distinct from population-wide household averages.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Surprise ancillary bill risk removed</Text>
            <Heading as="p" size="2xl" mt="1">{dollars.format(result.surpriseEliminated)}</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Ancillary clinicians (anesthesia, imaging, pathology) are priced inside the single episode bundle.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Published max routine patient liability</Text>
            <Heading as="p" size="2xl" mt="1">{dollars.format(result.procedure.maxRoutinePatientLiability)}</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Disclosed upfront before scheduling; emergency trauma care remains outside shoppable bundles.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea03-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea03-controls" size="xl">Compare shoppable procedures &amp; price compression</Heading>
        <Box>
          <label htmlFor="bundle-procedure">Shoppable procedure (single-patient example)</label>
          <NativeSelect.Root maxW="20rem" mt="2">
            <NativeSelect.Field
              id="bundle-procedure"
              value={procedureId}
              onChange={e => setProcedureId(e.currentTarget.value as ShoppableProcedureId)}
            >
              {shoppableProcedures.map(proc => (
                <option key={proc.id} value={proc.id}>{proc.label}</option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
        <PolicySlider
          label="Commercial price-dispersion compression toward regional median bundle"
          value={compressionPct}
          min={0}
          max={35}
          step={1}
          onChange={setCompressionPct}
        />
      </Stack>

      <Stack as="section" aria-labelledby="idea03-chart" gap="4" minW="0">
        <Heading as="h2" id="idea03-chart" size="xl">Episode cost components: baseline vs. canonical bundle</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Facility",
                  x: ["Fragmented baseline", "Canonical all-in bundle"],
                  y: [result.procedure.baselineFacility, result.bundleFacility],
                  marker: { color: palette.blue },
                  hovertemplate: "%{x}<br>Facility: $%{y:,.0f}<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Surgeon / proceduralist",
                  x: ["Fragmented baseline", "Canonical all-in bundle"],
                  y: [result.procedure.baselineSurgeon, result.bundleSurgeon],
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Surgeon: $%{y:,.0f}<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Anesthesia",
                  x: ["Fragmented baseline", "Canonical all-in bundle"],
                  y: [result.procedure.baselineAnesthesia, result.bundleAnesthesia],
                  marker: { color: palette.green },
                  hovertemplate: "%{x}<br>Anesthesia: $%{y:,.0f}<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Imaging & pathology",
                  x: ["Fragmented baseline", "Canonical all-in bundle"],
                  y: [result.procedure.baselineImagingPathology, result.bundleImagingPathology],
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Imaging/pathology: $%{y:,.0f}<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Surprise / ancillary variance",
                  x: ["Fragmented baseline", "Canonical all-in bundle"],
                  y: [result.procedure.baselineSurpriseRisk, 0],
                  marker: { color: palette.orange },
                  hovertemplate: "%{x}<br>Surprise variance: $%{y:,.0f}<extra></extra>",
                },
              ]}
              layout={{
                barmode: "stack",
                yaxis: { title: { text: `Total episode cost (${HEALTHCARE_PRICE_YEAR} dollars)` }, tickprefix: "$", automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.25 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Canonical bundle breakdown table">
          <Table.Root size="sm" striped minW="520px">
            <Table.Caption captionSide="top">Single-episode billing comparison for {result.procedure.label} ({HEALTHCARE_PRICE_YEAR} dollars)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Component</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Fragmented baseline</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Canonical bundle</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row><Table.Cell as="th" scope="row">Facility</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.procedure.baselineFacility)}</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.bundleFacility)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Surgeon / proceduralist</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.procedure.baselineSurgeon)}</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.bundleSurgeon)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Anesthesia</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.procedure.baselineAnesthesia)}</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.bundleAnesthesia)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Imaging &amp; pathology</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.procedure.baselineImagingPathology)}</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.bundleImagingPathology)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Surprise / ancillary variance</Table.Cell><Table.Cell textAlign="end" color="orange.fg">{dollars.format(result.procedure.baselineSurpriseRisk)}</Table.Cell><Table.Cell textAlign="end">$0</Table.Cell></Table.Row>
              <Table.Row fontWeight="semibold"><Table.Cell as="th" scope="row">Total episode price</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.baselineTotal)}</Table.Cell><Table.Cell textAlign="end" color="teal.fg">{dollars.format(result.bundleTotal)}</Table.Cell></Table.Row>
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
