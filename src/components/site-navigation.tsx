import { Container, Flex, HStack, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { ColorModeButton } from "@/components/ui/color-mode";
import { destinations, healthcareDestinations, healthcareHub } from "@/src/data/navigation";

export function SiteHeader() {
  return (
    <Container as="header" maxW="7xl" px={{ base: 4, md: 8 }}>
      <Flex justify="space-between" align="center" gap="4" py="4" borderBottomWidth="1px">
        <HStack gap="6">
          <Link asChild fontWeight="semibold"><NextLink href="/">Economic Policy Scenario Lab</NextLink></Link>
          <Link asChild fontSize="sm" color="teal.fg" fontWeight="medium">
            <NextLink href={healthcareHub.href}>Healthcare</NextLink>
          </Link>
        </HStack>
        <ColorModeButton />
      </Flex>
    </Container>
  );
}

export function PageNavigation({ page }: { page: number }) {
  const previous = page > 0 ? destinations[page - 1] : { label: "Table of Contents", href: "/" };
  const next = destinations[page + 1];
  return (
    <Flex as="nav" aria-label="Reading order" justify="space-between" flexWrap="wrap" gap="4" borderTopWidth="1px" pt="5" mt="8">
      <Link asChild color="teal.fg"><NextLink href={previous.href}>← {previous.label}</NextLink></Link>
      <HStack gap="4">
        <Text fontSize="sm" color="fg.muted">{page + 1} of {destinations.length}</Text>
        {next && <Link asChild color="teal.fg"><NextLink href={next.href}>{next.label} →</NextLink></Link>}
      </HStack>
    </Flex>
  );
}

export function HealthcareNavigation({ index }: { index: number }) {
  const previous = index > 0 ? healthcareDestinations[index - 1] : healthcareHub;
  const next = healthcareDestinations[index + 1];
  return (
    <Flex as="nav" aria-label="Healthcare reading order" justify="space-between" flexWrap="wrap" gap="4" borderTopWidth="1px" pt="5" mt="8">
      <Link asChild color="teal.fg"><NextLink href={previous.href}>← {previous.label}</NextLink></Link>
      <HStack gap="4">
        <Link asChild fontSize="sm" color="fg.muted"><NextLink href={healthcareHub.href}>All Healthcare Ideas</NextLink></Link>
        <Text fontSize="sm" color="fg.muted">Idea {index + 1} of {healthcareDestinations.length}</Text>
        {next && <Link asChild color="teal.fg"><NextLink href={next.href}>{next.label} →</NextLink></Link>}
      </HStack>
    </Flex>
  );
}
