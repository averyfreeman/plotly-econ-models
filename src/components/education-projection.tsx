"use client";

import { Box, Card, Heading, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { educationProjection, HOUSEHOLDS_MILLIONS } from "../data/policy-model";
import { PolicySlider } from "./policy-slider";
import { useChartPalette } from "./responsive-chart";
import { ProjectionChart } from "./working-family-charts";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const billions = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const columns = [
  ["schoolOutlaysBillions", "K–12 outlays"],
  ["tuitionOutlaysBillions", "Tuition outlays"],
  ["receiptsBillions", "Independent tax receipts"],
  ["directBudgetCostBillions", "Net direct federal cost"],
  ["workingFamilyTuitionSavingsBillions", "Working-family tuition savings"],
  ["workingFamilyTuitionSavingsPerHousehold", "Average savings per household"],
] as const;

export function EducationProjection() {
  const [scale, setScale] = useState(100);
  const [savingsShare, setSavingsShare] = useState(50);
  const [receipts, setReceipts] = useState(0);
  const rows = educationProjection(scale, savingsShare, receipts);
  const baseline = educationProjection(0, 0, 0);
  const final = rows[rows.length - 1];
  const palette = useChartPalette();

  return (
    <>
      <Stack as="section" aria-labelledby="education-outcomes" gap="4" minW="0">
        <Heading as="h2" id="education-outcomes" size="xl">How much tuition could working families save?</Heading>
        <ProjectionChart title="Working-family purchasing power from lower tuition" axis="Dollars per household per year"
          paths={[
            { name: "Current policy", rows: baseline, color: palette.gray, dash: "dot" },
            { name: "Public education proposal", rows, color: palette.teal, dash: "solid" },
          ]}
          field="workingFamilyTuitionSavingsPerHousehold" hover="$%{y:,.0f} per household per year" dollarAxis />
        <Text fontSize="sm" color="fg.muted">The dotted line shows current policy. The solid line averages avoided tuition across an assumed {HOUSEHOLDS_MILLIONS} million U.S. households in the lower 60% by income. This includes households with no student in the program. Income is our proxy because the notebook supplies no estimate by household net worth. The model holds dollar assumptions fixed and phases in household savings through 2029.</Text>
      </Stack>
      <Card.Root as="section" aria-labelledby="education-controls">
        <Card.Body>
          <Stack gap="4">
            <Heading as="h2" id="education-controls" size="xl">Set the program and funding assumptions</Heading>
            <PolicySlider label="Share of the full education package we fund" value={scale} max={100} onChange={setScale} />
            <PolicySlider label="Tuition funding that replaces working-family out-of-pocket costs"
              value={savingsShare} max={100} onChange={setSavingsShare} />
            <PolicySlider label="Independent federal tax receipts at full program size" value={receipts} max={260}
              step={5} format={(value) => `${dollars.format(value)} billion per year`} onChange={setReceipts} />
            <Text fontSize="sm" color="fg.muted">The receipts slider tests how much the proposed taxes would need to raise. Receipts scale with the size of the package. We start at zero because the notebook pools education offsets with dividend revenue from the buyback proposal.</Text>
            <Text role="status">At full rollout, working families save an average of {dollars.format(final.workingFamilyTuitionSavingsPerHousehold)} per household per year. Annual federal outlays minus selected tax receipts total ${billions.format(final.directBudgetCostBillions)} billion.</Text>
          </Stack>
        </Card.Body>
      </Card.Root>
      <Stack as="section" aria-labelledby="education-table" gap="3" minW="0">
        <Heading as="h2" id="education-table" size="xl">Ten-year projection table</Heading>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Scrollable public education projections">
          <Table.Root size="sm" striped minW="850px">
            <Table.Caption captionSide="top">Changes from current policy. Amounts are in billions of dollars except the per-household average.</Table.Caption>
            <Table.Header><Table.Row>
              <Table.ColumnHeader scope="col">Year</Table.ColumnHeader>
              {columns.map(([key, label]) => <Table.ColumnHeader key={key} scope="col" textAlign="end">{label}</Table.ColumnHeader>)}
            </Table.Row></Table.Header>
            <Table.Body>
              {rows.map((row) => (
                <Table.Row key={row.year}>
                  <Table.Cell as="th" scope="row">{row.year}</Table.Cell>
                  {columns.map(([key]) => (
                    <Table.Cell key={key} textAlign="end">{(key === "workingFamilyTuitionSavingsPerHousehold" ? dollars : billions).format(row[key])}</Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
        <Text fontSize="sm" color="fg.muted">Federal outlays and the selected receipts start in 2027 at their full annual amounts for the chosen program size. Household savings ramp up as students take part. Net direct cost excludes interest and any later changes in earnings or tax collections.</Text>
      </Stack>
    </>
  );
}
