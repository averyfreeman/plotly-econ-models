import { Container } from "@chakra-ui/react";
import { ScenarioWorkbench } from "@/src/components/scenario-workbench";
import { PageNavigation } from "@/src/components/site-navigation";
import { scenarios } from "@/src/data/scenarios";

export default function DemoPage() {
  return (
    <main>
      <ScenarioWorkbench scenarios={scenarios} />
      <Container maxW="7xl" pb="8"><PageNavigation page={8} /></Container>
    </main>
  );
}
