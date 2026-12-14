import { Box, Container, Flex, Heading, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import NextLink from "next/link";
import { healthcareModules } from "@/src/data/healthcare-model";
import { destinations, healthcareHub } from "@/src/data/navigation";

export default function HomePage() {
  return (
    <Container as="main" maxW="6xl" py={{ base: 8, md: 12 }}>
      <Stack gap={{ base: 8, md: 10 }}>
        <Stack textAlign="center" gap="4">
          <Heading as="h1" size={{ base: "3xl", md: "5xl" }} letterSpacing="tight">
            How are we going to improve things now?
          </Heading>
          <Text maxW="2xl" mx="auto" color="fg.muted" fontSize={{ base: "md", md: "xl" }}>
            What could we afford if policy worked better for working families? Explore how the choices we make today shape our household budgets and the economy we share.
          </Text>
        </Stack>
        <Box as="figure" w="min(72vw, 36rem)" mx="auto" borderRadius="2xl" overflow="hidden" shadow="lg">
          <Image src="/nasa_earth_from_space_1024x1024.webp" alt="Earth viewed from space" width={1024} height={1024}
            preload sizes="(max-width: 800px) 72vw, 576px" style={{ width: "100%", height: "auto", display: "block" }} />
        </Box>
        <Box as="nav" aria-labelledby="contents-heading">
          <Heading as="h2" id="contents-heading" size="xl" mb="4">Table of Contents</Heading>
          <SimpleGrid as="ol" listStyle="none" columns={{ base: 1, md: 3 }} gap="4">
            {destinations.map(({ href, label }) => (
              <Box as="li" key={href}>
                <Link asChild display="block" p="5" borderWidth="1px" borderRadius="xl" bg="bg.panel" fontWeight="semibold" color="teal.fg">
                  <NextLink href={href}>{label} →</NextLink>
                </Link>
              </Box>
            ))}
          </SimpleGrid>
        </Box>

        <Box as="section" aria-labelledby="healthcare-heading" pt="4" borderTopWidth="1px">
          <Flex justify="space-between" align={{ base: "start", md: "baseline" }} flexWrap="wrap" gap="3" mb="3">
            <Heading as="h2" id="healthcare-heading" size="xl">Healthcare</Heading>
            <Link asChild fontWeight="semibold" color="teal.fg">
              <NextLink href={healthcareHub.href}>Open Healthcare Overview →</NextLink>
            </Link>
          </Flex>
          <Text color="fg.muted" maxW="4xl" mb="5">
            Explore ten interactive policy modules examining how a Universal Healthcare Market Utility could replace provider networks, opaque chargemasters, revenue-driven coding, PBM spread pricing, and monopoly drug pricing with regulated returns, innovation contracts, and a declining transition dividend.
          </Text>
          <SimpleGrid as="ol" listStyle="none" columns={{ base: 1, md: 2 }} gap="4">
            {healthcareModules.map(mod => (
              <Box as="li" key={mod.href}>
                <Link asChild display="block" p="5" borderWidth="1px" borderRadius="xl" bg="bg.panel" h="100%">
                  <NextLink href={mod.href}>
                    <Stack gap="1.5">
                      <Text fontWeight="semibold" color="teal.fg">{mod.shortTitle} →</Text>
                      <Text fontSize="sm" color="fg.muted">{mod.question}</Text>
                    </Stack>
                  </NextLink>
                </Link>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      </Stack>
    </Container>
  );
}
