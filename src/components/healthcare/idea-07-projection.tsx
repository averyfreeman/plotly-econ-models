"use client";

import { Box, Card, Heading, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import { HEALTHCARE_PRICE_YEAR, pharmaAnnuityModel } from "@/src/data/healthcare-model";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Idea07Projection() {
  const [eligiblePatientsThousands, setEligiblePatientsThousands] = useState(80);
  const [contractBillions, setContractBillions] = useState(24);
  const result = pharmaAnnuityModel(eligiblePatientsThousands, contractBillions);
  const palette = useChartPalette();
  const chartTitle = "12-year breakthrough therapy outlay ($B) & patient access comparison";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Patients treated (universal access)</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              {result.annuityPatientsTreatedThousands.toFixed(0)}k vs. {result.monopolyPatientsTreatedThousands.toFixed(0)}k
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Single breakthrough drug example: 90% universal access vs. 35% restricted access at $180k/yr.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Direct federal annuity outlay (cost)</Text>
            <Heading as="p" size="2xl" mt="1" color="orange.fg">
              ${result.annuity12YrFederalOutlayBillions.toFixed(1)}B / 12 yr
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              ${(result.annuity12YrFederalOutlayBillions / 12).toFixed(2)}B/yr direct federal budget commitment ({HEALTHCARE_PRICE_YEAR} dollars).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Annual unit price per patient</Text>
            <Heading as="p" size="2xl" mt="1">
              {dollars.format(result.annualPerPatientAnnuityMarginalCost)} vs. {dollars.format(result.annualPerPatientMonopolyCost)}
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Near-marginal unit price removes coinsurance barriers while preserving securitizable R&amp;D returns.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea07-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea07-controls" size="xl">Adjust patient population &amp; 12-year annuity contract</Heading>
        <PolicySlider
          label="Eligible U.S. patient population for breakthrough therapy"
          value={eligiblePatientsThousands}
          min={20}
          max={250}
          step={10}
          format={v => `${v},000 patients`}
          onChange={setEligiblePatientsThousands}
        />
        <PolicySlider
          label="12-year federal innovation annuity contract value"
          value={contractBillions}
          min={12}
          max={36}
          step={2}
          format={v => `$${v}B over 12 years ($${(v / 12).toFixed(1)}B/yr)`}
          onChange={setContractBillions}
        />
      </Stack>

      <Stack as="section" aria-labelledby="idea07-chart" gap="4" minW="0">
        <Heading as="h2" id="idea07-chart" size="xl">12-year cumulative outlays: monopoly pricing vs. innovation annuity</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[
                {
                  type: "bar",
                  name: "Monopoly unit-price spend (restricted access)",
                  x: ["Monopoly baseline", "Federal innovation annuity"],
                  y: [result.monopoly12YrTotalBillions, 0],
                  marker: { color: palette.gray },
                  hovertemplate: "%{x}<br>Monopoly spend: $%{y:,.1f}B<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Federal annuity contract outlay",
                  x: ["Monopoly baseline", "Federal innovation annuity"],
                  y: [0, result.annuity12YrFederalOutlayBillions],
                  marker: { color: palette.orange },
                  hovertemplate: "%{x}<br>Federal annuity: $%{y:,.1f}B<extra></extra>",
                },
                {
                  type: "bar",
                  name: "Near-marginal supply cost (universal access)",
                  x: ["Monopoly baseline", "Federal innovation annuity"],
                  y: [0, result.annuity12YrMarginalSupplyBillions],
                  marker: { color: palette.teal },
                  hovertemplate: "%{x}<br>Marginal supply: $%{y:,.2f}B<extra></extra>",
                },
              ]}
              layout={{
                barmode: "stack",
                yaxis: { title: { text: `12-year cumulative outlay ($ billions, ${HEALTHCARE_PRICE_YEAR}$)` }, tickprefix: "$", ticksuffix: "B", automargin: true },
                xaxis: { type: "category", automargin: true },
                legend: { orientation: "h", y: -0.25 },
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Innovation annuity comparison table">
          <Table.Root size="sm" striped minW="560px">
            <Table.Caption captionSide="top">Single breakthrough therapy 12-year comparison ({HEALTHCARE_PRICE_YEAR} dollars; illustrative 2.5 yr avg. therapy)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Metric</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Monopoly baseline</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Innovation annuity</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row><Table.Cell as="th" scope="row">Patients treated</Table.Cell><Table.Cell textAlign="end">{result.monopolyPatientsTreatedThousands.toFixed(0)},000</Table.Cell><Table.Cell textAlign="end" color="teal.fg">{result.annuityPatientsTreatedThousands.toFixed(0)},000</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Annual unit price per patient</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.annualPerPatientMonopolyCost)}</Table.Cell><Table.Cell textAlign="end">{dollars.format(result.annualPerPatientAnnuityMarginalCost)}</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Direct federal annuity budget cost (12 yr)</Table.Cell><Table.Cell textAlign="end">$0.0B</Table.Cell><Table.Cell textAlign="end" color="orange.fg">${result.annuity12YrFederalOutlayBillions.toFixed(1)}B</Table.Cell></Table.Row>
              <Table.Row fontWeight="semibold"><Table.Cell as="th" scope="row">Total 12-year system outlay</Table.Cell><Table.Cell textAlign="end">${result.monopoly12YrTotalBillions.toFixed(1)}B</Table.Cell><Table.Cell textAlign="end">${result.annuity12YrCombinedOutlayBillions.toFixed(1)}B</Table.Cell></Table.Row>
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
