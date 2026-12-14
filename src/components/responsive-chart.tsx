"use client";

import { Box, Center, Spinner, Text } from "@chakra-ui/react";
import { useColorModeValue } from "@/components/ui/color-mode";
import dynamic from "next/dynamic";
import type { Data, Layout } from "plotly.js";
import type { PlotParams } from "react-plotly.js";

const Plot = dynamic<PlotParams>(() => import("react-plotly.js"), {
  ssr: false,
  loading: () => (
    <Center h="100%" minH="280px" color="fg.muted">
      <Spinner size="sm" mr="3" />
      <Text fontSize="sm">Loading interactive chart…</Text>
    </Center>
  ),
});

interface ResponsiveChartProps {
  data: Data[];
  layout: Partial<Layout>;
  label: string;
}

export function useChartPalette() {
  return useColorModeValue(
    { foreground: "#374151", grid: "#e2e8f0", teal: "#087468", orange: "#9a481d", gray: "#64748b", blue: "#426a95", green: "#20734c" },
    { foreground: "#e2e8f0", grid: "#374151", teal: "#5eead4", orange: "#fdba74", gray: "#a3b1c6", blue: "#93c5fd", green: "#86efac" },
  );
}

export function ResponsiveChart({ data, layout, label }: ResponsiveChartProps) {
  const palette = useChartPalette();
  const axes = { gridcolor: palette.grid, zerolinecolor: palette.gray };
  return (
    <Box
      role="group"
      aria-label={label}
      h={{ base: "300px", md: "340px" }}
      w="100%"
      css={{
        _dark: {
          // Plotly sets the series-name rectangle's fill and opacity inline.
          "& .hoverlayer g.hovertext > rect": {
            fill: "#111827 !important",
            fillOpacity: "1 !important",
          },
        },
      }}
    >
      <Plot
        data={data}
        layout={{
          autosize: true,
          ...layout,
          xaxis: { ...layout.xaxis, ...axes },
          yaxis: { ...layout.yaxis, ...axes },
          ...(layout.yaxis2 && { yaxis2: { ...axes, ...layout.yaxis2 } }),
          margin: { l: 58, r: 26, t: 30, b: 78, ...layout?.margin },
          paper_bgcolor: "rgba(0,0,0,0)",
          plot_bgcolor: "rgba(0,0,0,0)",
          font: { family: "Arial, sans-serif", color: palette.foreground, size: 11, ...layout?.font },
        }}
        config={{
          responsive: true,
          displaylogo: false,
          modeBarButtonsToRemove: ["lasso2d", "select2d"],
        }}
        useResizeHandler
        style={{ height: "100%", width: "100%" }}
      />
    </Box>
  );
}
