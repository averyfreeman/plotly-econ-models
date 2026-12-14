"use client";

import { Slider } from "@chakra-ui/react";

export function PolicySlider({ label, value, min = 0, max, step = 1, format = percent, onChange }: {
  label: string;
  value: number;
  min?: number;
  max: number;
  step?: number;
  format?: (value: number) => string;
  onChange: (value: number) => void;
}) {
  return (
    <Slider.Root min={min} max={max} step={step} value={[value]} onValueChange={({ value }) => onChange(value[0])}
      getAriaValueText={({ value }) => format(value)} colorPalette="teal">
      <Slider.Label fontWeight="semibold">{label}</Slider.Label>
      <Slider.ValueText>{format(value)}</Slider.ValueText>
      <Slider.Control>
        <Slider.Track><Slider.Range /></Slider.Track>
        <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
  );
}

function percent(value: number) {
  return `${value}%`;
}
