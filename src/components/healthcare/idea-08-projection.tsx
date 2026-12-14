"use client";

import { Box, Card, Heading, SimpleGrid, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { PolicySlider } from "@/src/components/policy-slider";
import { ResponsiveChart, useChartPalette } from "@/src/components/responsive-chart";
import { HEALTHCARE_PRICE_YEAR, offPatentPrizeModel } from "@/src/data/healthcare-model";

export function Idea08Projection() {
  const [successRatePct, setSuccessRatePct] = useState(20);
  const [prizeSharePct, setPrizeSharePct] = useState(20);
  const result = offPatentPrizeModel(successRatePct, prizeSharePct);
  const palette = useChartPalette();
  const chartTitle = "Generic Drug Discovery Fund ($3B): private return vs. public & household savings";

  return (
    <>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Net 5-yr public &amp; household savings</Text>
            <Heading as="p" size="2xl" mt="1" color="teal.fg">
              ${result.netPublicAndHouseholdSavingsBillions.toFixed(1)}B
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Validated savings minus federal prizes ({result.expectedSuccesses.toFixed(1)} successful trials of {result.trialsRun}; {HEALTHCARE_PRICE_YEAR} dollars).
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Federal prize payout (success-only)</Text>
            <Heading as="p" size="2xl" mt="1">${result.federalPrizePayoutBillions.toFixed(1)}B</Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Zero federal payout on failed trials; validated generics enter immediate competition.
            </Text>
          </Card.Body>
        </Card.Root>
        <Card.Root>
          <Card.Body>
            <Text fontSize="xs" color="fg.muted" textTransform="uppercase">Discovery fund net profit / loss</Text>
            <Heading as="p" size="2xl" mt="1" color={result.investorNetReturnBillions >= 0 ? "teal.fg" : "orange.fg"}>
              {result.investorNetReturnBillions >= 0 ? `+$${result.investorNetReturnBillions.toFixed(1)}B` : `-$${Math.abs(result.investorNetReturnBillions).toFixed(1)}B`}
            </Heading>
            <Text fontSize="xs" color="fg.muted" mt="1">
              Private investors absorb full loss if trial success rates fall below break-even.
            </Text>
          </Card.Body>
        </Card.Root>
      </SimpleGrid>

      <Stack as="section" aria-labelledby="idea08-controls" gap="4" maxW="3xl">
        <Heading as="h2" id="idea08-controls" size="xl">Adjust repurposing trial success rate &amp; prize share</Heading>
        <PolicySlider
          label="Phase III off-patent repurposing portfolio success rate (10 trials × $300M)"
          value={successRatePct}
          min={10}
          max={40}
          step={5}
          onChange={setSuccessRatePct}
        />
        <PolicySlider
          label="Federal Therapeutic Discovery Prize share of validated 5-year social savings"
          value={prizeSharePct}
          min={10}
          max={35}
          step={5}
          onChange={setPrizeSharePct}
        />
      </Stack>

      <Stack as="section" aria-labelledby="idea08-chart" gap="4" minW="0">
        <Heading as="h2" id="idea08-chart" size="xl">Discovery fund economics vs. status-quo missing market</Heading>
        <Card.Root minW="0">
          <Card.Header pb="0"><Heading as="h3" size="md">{chartTitle}</Heading></Card.Header>
          <Card.Body pt="0" px="2">
            <ResponsiveChart
              label={chartTitle}
              data={[{
                type: "bar",
                x: [
                  "Status-quo private funding",
                  "Fund capital deployed",
                  "Federal prize payout",
                  "Investor net profit / loss",
                  "Net public & household savings",
                ],
                y: [
                  0,
                  result.fundCapitalBillions,
                  result.federalPrizePayoutBillions,
                  result.investorNetReturnBillions,
                  result.netPublicAndHouseholdSavingsBillions,
                ],
                marker: {
                  color: [
                    palette.gray,
                    palette.blue,
                    palette.orange,
                    result.investorNetReturnBillions >= 0 ? palette.green : palette.orange,
                    palette.teal,
                  ],
                },
                hovertemplate: "%{x}<br>$%{y:,.1f}B<extra></extra>",
              }]}
              layout={{
                yaxis: { title: { text: `Billions of ${HEALTHCARE_PRICE_YEAR} dollars` }, tickprefix: "$", ticksuffix: "B", automargin: true },
                xaxis: { type: "category", automargin: true },
                showlegend: false,
              }}
            />
          </Card.Body>
        </Card.Root>
        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" tabIndex={0} role="region" aria-label="Off-patent discovery prize table">
          <Table.Root size="sm" striped minW="540px">
            <Table.Caption captionSide="top">Illustrative $3B Generic Drug Discovery Fund vs. unfinanced baseline ({HEALTHCARE_PRICE_YEAR} dollars)</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader scope="col">Portfolio metric</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Status-quo baseline</Table.ColumnHeader>
                <Table.ColumnHeader scope="col" textAlign="end">Discovery prize model</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row><Table.Cell as="th" scope="row">Private capital deployed (10 × $300M trials)</Table.Cell><Table.Cell textAlign="end">$0.0B</Table.Cell><Table.Cell textAlign="end">${result.fundCapitalBillions.toFixed(1)}B</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Validated 5-year social savings</Table.Cell><Table.Cell textAlign="end">$0.0B</Table.Cell><Table.Cell textAlign="end">${result.validated5YrSocialSavingsBillions.toFixed(1)}B</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Federal prize payout ({prizeSharePct}% of validated)</Table.Cell><Table.Cell textAlign="end">$0.0B</Table.Cell><Table.Cell textAlign="end">${result.federalPrizePayoutBillions.toFixed(1)}B</Table.Cell></Table.Row>
              <Table.Row><Table.Cell as="th" scope="row">Investor net profit / loss</Table.Cell><Table.Cell textAlign="end">$0.0B</Table.Cell><Table.Cell textAlign="end" color={result.investorNetReturnBillions >= 0 ? "teal.fg" : "orange.fg"}>{result.investorNetReturnBillions >= 0 ? `+$${result.investorNetReturnBillions.toFixed(1)}B` : `-$${Math.abs(result.investorNetReturnBillions).toFixed(1)}B`}</Table.Cell></Table.Row>
              <Table.Row fontWeight="semibold"><Table.Cell as="th" scope="row">Net public &amp; household savings</Table.Cell><Table.Cell textAlign="end">$0.0B</Table.Cell><Table.Cell textAlign="end" color="teal.fg">${result.netPublicAndHouseholdSavingsBillions.toFixed(1)}B</Table.Cell></Table.Row>
            </Table.Body>
          </Table.Root>
        </Box>
      </Stack>
    </>
  );
}
