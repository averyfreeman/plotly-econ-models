"use client";

import { Card, Heading, Link, SimpleGrid, Text } from "@chakra-ui/react";
import type { Dash, Data } from "plotly.js";
import type { TaxProjectionRow } from "../data/policy-model";
import { EXAMPLE_MORTGAGE_PRINCIPAL, HOUSEHOLDS_MILLIONS } from "../data/policy-model";
import { ResponsiveChart } from "./responsive-chart";

export type ChartPath<Row = TaxProjectionRow> = {
  name: string;
  rows: Row[];
  color: string;
  dash: Dash;
};

export function ProjectionChart<Field extends string>({ title, axis, paths, field, hover, dollarAxis = false, projectionYearsOnly = false }: {
  title: string;
  axis: string;
  paths: ChartPath<{ year: number } & Record<Field, number>>[];
  field: Field;
  hover: string;
  dollarAxis?: boolean;
  projectionYearsOnly?: boolean;
}) {
  const data: Data[] = paths.map(({ name, rows, color, dash }) => {
    const years = projectionYearsOnly ? rows.slice(1) : rows;
    return {
      name,
      type: "scatter",
      mode: "lines+markers",
      x: years.map(({ year }) => year),
      y: years.map((row) => row[field]),
      line: { color, width: 2.5, dash },
      marker: { size: 5 },
      hovertemplate: "%{x}: " + hover + "<extra>%{fullData.name}</extra>",
    };
  });
  return (
    <Card.Root minW="0">
      <Card.Header pb="0"><Heading as="h3" size="md">{title}</Heading></Card.Header>
      <Card.Body px="2" pt="0">
        <ResponsiveChart label={title} data={data} layout={{
          xaxis: { dtick: 2, tickformat: "d", title: { text: "Projection year" }, automargin: true },
          yaxis: { title: { text: axis }, automargin: true, ...(dollarAxis && { tickprefix: "$", tickformat: ",.0f" }) },
          showlegend: false,
          margin: { l: 66, b: 55 },
        }} />
      </Card.Body>
    </Card.Root>
  );
}

const mortgagePrincipal = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
  .format(EXAMPLE_MORTGAGE_PRINCIPAL);

export function WorkingFamilyCharts({ paths, householdPaths = paths, scenarioNote }: {
  paths: ChartPath[];
  householdPaths?: ChartPath[];
  scenarioNote?: string;
}) {
  return (
    <>
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="4" minW="0">
        <ProjectionChart title="Working-family purchasing power" axis="2026 dollars per household per year"
          paths={householdPaths} field="householdPurchasingPowerReal" hover="$%{y:,.0f} per household per year"
          dollarAxis projectionYearsOnly />
        <ProjectionChart title="Purchasing power for a new homebuyer" axis="2026 dollars per borrower per year"
          paths={paths} field="mortgagePaymentSavingsReal" hover="$%{y:,.0f} per borrower per year"
          dollarAxis projectionYearsOnly />
      </SimpleGrid>
      <Text color="fg.muted" fontSize="sm">
        The household average shows how much more or less the lower 60% of U.S. households by income can spend each year compared with the baseline. We combine the change in after-tax income and modeled basket savings. We use income as a proxy because the model has no estimate by net worth, and we divide the group totals by an assumed {HOUSEHOLDS_MILLIONS} million households.
        {scenarioNote && ` ${scenarioNote}`}
      </Text>
      <Text color="fg.muted" fontSize="sm">
        The borrower chart shows how much more or less cash you would have each year after principal and interest on a new {mortgagePrincipal} 30-year fixed mortgage, compared with taking out the same loan at the baseline rate. Each year represents a new loan. The household average excludes this effect. In 2024, lenders originated 3.08 million first-lien home-purchase loans nationwide across all income groups. <Link href="https://www.fhfa.gov/data/nmdb" color="teal.fg" textDecoration="underline">Federal Housing Finance Agency mortgage statistics</Link>
      </Text>
    </>
  );
}
