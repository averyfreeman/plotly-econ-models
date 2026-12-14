import { Switch } from "@chakra-ui/react";

interface ScenarioSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export function ScenarioSwitch({ checked, onChange, label }: ScenarioSwitchProps) {
  return (
    <Switch.Root checked={checked} onCheckedChange={({ checked }) => onChange(checked)} colorPalette="teal">
      <Switch.HiddenInput />
      <Switch.Control bg="gray.500" _checked={{ bg: "colorPalette.solid" }}>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>{label}</Switch.Label>
    </Switch.Root>
  );
}
