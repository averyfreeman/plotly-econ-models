import type { Metadata } from "next";
import { Container, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { EducationProjection } from "@/src/components/education-projection";
import { PageNavigation } from "@/src/components/site-navigation";

export const metadata: Metadata = { title: "Fund Public Schools and Cut Tuition Costs" };

export default function PublicEducationPage() {
  return (
    <Container as="main" maxW="7xl" px={{ base: 4, md: 8 }} py={{ base: 8, md: 12 }}>
      <Stack as="article" gap={{ base: 8, md: 10 }}>
        <Stack as="header" gap="4" maxW="4xl">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }}>Fund Public Schools and Cut Tuition Costs</Heading>
          <Text fontSize="lg">We can make a common public school system the standard for every family. When wealthy families can buy access to better-resourced schools and influential networks, those advantages can pass from one generation to the next. By giving families at every income level a stake in the same system and closing funding gaps between districts, we can make a child’s opportunities depend less on family wealth.</Text>
          <Text>Finland gives us a model for bringing schools under common rules. Almost all of its primary and lower-secondary schools are public. The few privately operated schools receive public funding and follow the national core curriculum. A U.S. transition could bring participating private schools into the public system under common funding and admissions rules and expand district capacity where enrollment shifts. <Link href="https://toolbox.finland.fi/wp-content/uploads/sites/2/2024/04/um_finfo_education_en_saavutettava-final-toolbox.pdf#page=4" color="teal.fg" textDecoration="underline">Finnish government overview</Link></Text>
          <Text>The notebook sets aside $140 billion a year to narrow funding gaps from kindergarten through grade 12 and $85 billion to cover tuition at public colleges and trade schools. The chart and table use those amounts. Estimating the full transition would also require assumptions about how many students move, which schools join the public system, and what districts spend to make room.</Text>
          <Text>The narrative proposes taxes on high-end private education and the highest-income households among its funding sources. Any private-education tax receipts would depend on how much tuition-paying enrollment remains during the transition. Here we test the amount those sources would need to raise independently. We leave out the dividend receipts from Chapter 6 so we can evaluate the education budget on its own.</Text>
          <Text fontSize="sm" color="fg.muted">Adapted from the school funding and free-college proposal in the Jupyter policy narrative and model.</Text>
        </Stack>

        <EducationProjection />

        <Stack as="section" aria-labelledby="education-limits" gap="3" maxW="4xl">
          <Heading as="h2" id="education-limits" size="xl">What can we gain beyond tuition savings?</Heading>
          <Text>When we improve school resources and make it easier to afford training, more people can complete an education that expands their choices at work. Research on school-finance reforms found improvements in adult outcomes, particularly for children from low-income families. Research on Tennessee Promise found gains in enrollment and degree attainment. Our chart counts the tuition families could avoid under the selected assumptions. <Link href="https://www.nber.org/papers/w20118" color="teal.fg" textDecoration="underline">School spending and adult outcomes</Link> · <Link href="https://www.nber.org/digest/202608/long-term-effects-tuition-free-community-college" color="teal.fg" textDecoration="underline">Tennessee Promise research</Link></Text>
        </Stack>
      </Stack>
      <PageNavigation page={6} />
    </Container>
  );
}
