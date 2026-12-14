"use client";

import { Box, Card, Heading, SimpleGrid, Slider, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import {
  CARD_FEE_BENCHMARK_PCT, CARD_FEES_BENCHMARK_BILLIONS, HOUSEHOLDS_MILLIONS,
  WORKING_FAMILY_PAYMENT_SAVINGS_SHARE, retailPaymentsProjection,
} from "../data/policy-model";
import { useChartPalette } from "./responsive-chart";
import { ProjectionChart } from "./working-family-charts";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const billions = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
const columns = [
  ["shiftedVolumeBillions", "Card spending that switches", "Billions of dollars"],
  ["merchantSavingsBillions", "Gross merchant savings", "Billions of dollars"],
  ["shopperSavingsBillions", "Savings passed to all shoppers", "Billions of dollars"],
  ["workingFamilySavingsBillions", "Savings reaching the lower 60% by income", "Billions of dollars"],
  ["workingFamilySavingsPerHousehold", "Average savings per household in the group", "Dollars"],
] as const;

function PaymentSlider({ label, value, max, step, onChange }: {
  label: string; value: number; max: number; step: number; onChange: (value: number) => void;
}) {
  return (
    <Slider.Root min={0} max={max} step={step} value={[value]} onValueChange={({ value }) => onChange(value[0])}
      getAriaValueText={({ value }) => `${value}%`} colorPalette="teal">
      <Slider.Label fontWeight="semibold">{label}</Slider.Label>
      <Slider.ValueText>{value}%</Slider.ValueText>
      <Slider.Control>
        <Slider.Track><Slider.Range /></Slider.Track>
        <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
  );
}

export function RetailPaymentsProjection() {
  const [shift, setShift] = useState(20);
  const [fee, setFee] = useState(0.35);
  const [passThrough, setPassThrough] = useState(50);
  const rows = retailPaymentsProjection(shift, fee, passThrough);
  const baseline = retailPaymentsProjection(0, fee, passThrough);
  const final = rows[rows.length - 1];
  const palette = useChartPalette();

  return (
    <>
      <Stack as="section" aria-labelledby="payment-outcomes" gap="4" minW="0">
        <Heading as="h2" id="payment-outcomes" size="xl">How much of a lower fee reaches shoppers?</Heading>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" minW="0">
          <ProjectionChart title="Working-family purchasing power from lower prices"
            axis="2025 dollars per household per year"
            paths={[
              { name: "Baseline with no card spending switched", rows: baseline, color: palette.gray, dash: "dot" },
              { name: "Retail payment option", rows, color: palette.teal, dash: "solid" },
            ]}
            field="workingFamilySavingsPerHousehold" hover="$%{y:,.0f} per household per year" dollarAxis />
          <ProjectionChart title="Gross merchant savings from lower payment fees" axis="Billions of 2025 dollars per year"
            paths={[
              { name: "Baseline with no card spending switched", rows: baseline, color: palette.gray, dash: "dot" },
              { name: "Retail payment option", rows, color: palette.teal, dash: "solid" },
            ]}
            field="merchantSavingsBillions" hover="$%{y:,.2f} billion per year" />
        </SimpleGrid>
        <Text fontSize="sm" color="fg.muted">The dotted line represents no shift in card spending. We hold the 2025 dollar benchmarks fixed and phase in the selected shift over 2027–2029. The household chart shows lower prices relative to baseline for the lower 60% of U.S. households by income. We assume they receive {WORKING_FAMILY_PAYMENT_SAVINGS_SHARE * 100}% of the savings that reach shoppers and divide that amount across an assumed {HOUSEHOLDS_MILLIONS} million households. That allocation is illustrative. The notebook provides no estimate by net worth.</Text>
      </Stack>
      <Card.Root as="section" aria-labelledby="payment-controls">
        <Card.Body>
          <Stack gap="4">
            <Heading as="h2" id="payment-controls" size="xl">Set the retail payment assumptions</Heading>
            <PaymentSlider label="Covered card spending that switches" value={shift} max={80} step={1} onChange={setShift} />
            <PaymentSlider label="Merchant fee on the new payment option" value={fee} max={CARD_FEE_BENCHMARK_PCT} step={0.01} onChange={setFee} />
            <PaymentSlider label="Merchant savings passed to shoppers through prices" value={passThrough} max={100} step={1} onChange={setPassThrough} />
            <Text role="status">At full rollout, the selected assumptions give {dollars.format(final.workingFamilySavingsPerHousehold)} a year in savings per household in the lower 60% by income.</Text>
          </Stack>
        </Card.Body>
      </Card.Root>
      <Stack as="section" aria-labelledby="payment-table" gap="3" minW="0">
        <Heading as="h2" id="payment-table" size="xl">Ten-year projection table</Heading>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Scrollable retail payments projections">
          <Table.Root size="sm" striped minW="760px">
            <Table.Caption captionSide="top">Annual payment effects relative to the baseline, in 2025 dollars</Table.Caption>
            <Table.Header><Table.Row>
              <Table.ColumnHeader scope="col">Year</Table.ColumnHeader>
              {columns.map(([key, label, unit]) => (
                <Table.ColumnHeader key={key} scope="col" textAlign="end">
                  {label}<Text as="span" display="block" fontWeight="normal">{unit}</Text>
                </Table.ColumnHeader>
              ))}
            </Table.Row></Table.Header>
            <Table.Body>
              {rows.map(row => (
                <Table.Row key={row.year}>
                  <Table.Cell as="th" scope="row">{row.year}</Table.Cell>
                  {columns.map(([key, , unit]) => (
                    <Table.Cell key={key} textAlign="end">{(unit === "Dollars" ? dollars : billions).format(row[key])}</Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Box>
        <Text color="fg.muted" fontSize="sm">We infer the spending covered by this scenario from the narrative’s ${CARD_FEES_BENCHMARK_BILLIONS} billion in annual card fees and its {CARD_FEE_BENCHMARK_PCT}% benchmark fee. Savings depend on the share of that spending that switches. The illustration assigns no avoided card fees when shoppers switch from cash.</Text>
      </Stack>
    </>
  );
}
