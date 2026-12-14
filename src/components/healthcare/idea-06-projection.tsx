"use client";

import { Box, Card, Heading, NativeSelect, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import { HEALTHCARE_PRICE_YEAR, pbmTransparencyModel } from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea06Projection() {
  const [substitutionRatePct, setSubstitutionRatePct] = useState(35);
  const [pbmBonusSharePct, setPbmBonusSharePct] = useState(20);
  const result = pbmTransparencyModel(substitutionRatePct, pbmBonusSharePct);
  const palette = useChartPalette();
  const chartTitle = "Annual commercial pharmacy spend per member: opaque PBM vs. transparent utility";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Net plan &amp; member savings</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              {dollars.format(result.reformedNetSavingsPerMember)} / yr
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Illustrative annual savings per commercial member ({HEALTHCARE_PRICE_YEAR} dollars) on a $1,400 baseline.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Transparent PBM total revenue</Text>
            <Heading as="p" size="2xl" mt="1">{dollars.format(result.totalReformedPbmRevenue)} / yr</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              ${result.reformedFlatAdminFee} flat fee ($17 PMPM) + {dollars.format(result.reformedPbmPerformanceBonus)} savings bonus.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Cited FTC market concentration</Text>
            <Heading as="p" size="2xl" mt="1" color="orange.fg">~80% / &gt;90%</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Top 3 PBMs process ~80% of U.S. prescriptions; top 6 account for &gt;90% (FTC staff report).
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea06-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea06-controls" size="xl">Adjust equivalent-drug substitution &amp; performance share</Heading>
        <PolicySlider
          label="Share of high-list addressable prescriptions shifted to low-cost equivalents ($700 → $12)"
          value={substitutionRatePct}
          min={10}
          max={60}
          step={5}
          onChange={setSubstitutionRatePct}
        />
        <Box>
          <label htmlFor="pbm-bonus">PBM demonstrated-savings performance share</label>
          <NativeSelect.Root maxW="18rem" mt="2">
            <NativeSelect.Field
              id="pbm-bonus"
              value={pbmBonusSharePct}
              onChange={e => setPbmBonusSharePct(Number(e.currentTarget.value))}
            >
              <option value={10}>10% of demonstrated savings</option>
              <option value={20}>20% of demonstrated savings (default)</option>
              <option value={30}>30% of demonstrated savings</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
      </Stack>

      <Stack as="section" aria-labelledby="idea06-chart" gap="4" minW="0">
        <Heading as="h2" id="idea06-chart" size="xl">Pharmacy spend breakdown: opaque baseline vs. transparent PBM</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Actual pharmacy acquisition cost",
                  x: ["Opaque PBM baseline", "Transparent fee + arbitrage"],
                  y: [result.baselineAnnualMemberDrugSpend - result.baselineOpaquePbmMargin, result.reformedAcquisitionCost],
                  marker: { color: palette.blue },
                  hovertemplate: "%{x}<br>Acquisition cost: $%{y:,.0f}/yr<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Opaque spread / retained rebates",
                  x: ["Opaque PBM baseline", "Transparent fee + arbitrage"],
                  y: [result.baselineOpaquePbmMargin, 0],
                  marker: { color: palette.orange },
                  hovertemplate: "%{x}<br>Opaque PBM margin: $%{y:,.0f}/yr<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Explicit PBM admin fee ($17 PMPM)",
                  x: ["Opaque PBM baseline", "Transparent fee + arbitrage"],
                  y: [0, result.reformedFlatAdminFee],
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Flat admin fee: $%{y:,.0f}/yr<extra></extra>",
                },
                {
                  type: "bar",
                  name: "PBM performance arbitrage bonus",
                  x: ["Opaque PBM baseline", "Transparent fee + arbitrage"],
                  y: [0, result.reformedPbmPerformanceBonus],
                  marker: { color: palette.green },
                  hovertemplate: "%{x}<br>Performance bonus: $%{y:,.0f}/yr<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Net savings returned to plan / member",
                  x: ["Opaque PBM baseline", "Transparent fee + arbitrage"],
                  y: [0, Math.max(0, result.reformedNetSavingsPerMember)],
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Net savings: $%{y:,.0f}/yr<extra></extra>",
                },
              ]}
              layout={{
                barmode: "stack",
                yaxis: { title: { text: `Dollars per member per year (${HEALTHCARE_PRICE_YEAR}$)` }, tickprefix: "$", automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.3 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="PBM spend breakdown table">
          <Table.Root size="sm" striped minW="540px">
            <Table.Caption captionSide="top">Illustrative annual commercial pharmacy spend per member ({HEALTHCARE_PRICE_YEAR} dollars)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Component</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Opaque baseline</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Transparent PBM</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row><Table.Cell as="th" scope="row">Net drug acquisition cost</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.baselineAnnualMemberDrugSpend - result.baselineOpaquePbmMargin)}</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.reformedAcquisitionCost)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Opaque spread / retained rebates</Table.Cell><Table.Cell textAlign="end" color="orange.fg">{dollars.format(result.baselineOpaquePbmMargin)}</Table.Cell><Table.Cell textAlign="end">$0</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Auditable admin fee ($17 PMPM)</Table.Cell><Table.Cell textAlign="end">$0</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.reformedFlatAdminFee)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Performance savings bonus ({pbmBonusSharePct}%)</Table.Cell><Table.Cell textAlign="end">$0</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.reformedPbmPerformanceBonus)}</Table.Cell></Table.Row>
              <Table.Row fontWeight="semibold"><Table.Cell as="th" scope="row">Net savings to plan / member</Table.Cell><Table.Cell textAlign="end">$0</Table.Cell><Table.Cell textAlign="end" color="teal.fg">{dollars.format(result.reformedNetSavingsPerMember)}</Table.Cell></Table.Row>
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
