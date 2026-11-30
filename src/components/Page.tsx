import type { ReactNode } from 'react';
import { Box, Container, Flex, Heading, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { pages } from '../data/pages';

/** Standard page wrapper: kicker, title, intro, body, and a link to the next tab. */
export function Page({
  kicker,
  title,
  intro,
  path,
  children,
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  /** This page's route, used to find the next tab. */
  path: string;
  children: ReactNode;
}) {
  const index = pages.findIndex((p) => p.path === path);
  const next = index >= 0 ? pages[index + 1] : undefined;

  return (
    <Container maxW="6xl" px={{ base: 4, md: 6 }} pt={{ base: 8, md: 14 }}>
      <Stack gap={4} maxW="3xl" mb={{ base: 10, md: 14 }} className="rise-in">
        <Text fontSize="sm" fontWeight={600} letterSpacing="0.08em" textTransform="uppercase" color="accent">
          {kicker}
        </Text>
        <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} lineHeight={1.1} letterSpacing="-0.02em">
          {title}
        </Heading>
        {intro && (
          <Text fontSize={{ base: 'lg', md: 'xl' }} color="muted" lineHeight={1.6}>
            {intro}
          </Text>
        )}
      </Stack>
      <Stack gap={{ base: 14, md: 20 }}>{children}</Stack>
      {next && <NextLink to={next.path} label={next.label} blurb={next.blurb} />}
    </Container>
  );
}

/** A titled block within a page. */
export function Section({ title, children, id }: { title?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <Box as="section" id={id}>
      {title && (
        <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} mb={5} letterSpacing="-0.01em" maxW="3xl">
          {title}
        </Heading>
      )}
      {children}
    </Box>
  );
}

/** Body copy column, capped at a comfortable reading width. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Stack gap={4} maxW="3xl" fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.75}>
      {children}
    </Stack>
  );
}

/** Pull-out callout for a key takeaway. */
export function Callout({ children, tone = 'accent' }: { children: ReactNode; tone?: 'accent' | 'good' }) {
  return (
    <Box
      borderLeft="4px solid"
      borderColor={tone}
      bg={tone === 'accent' ? 'accentSoft' : 'goodSoft'}
      px={{ base: 5, md: 6 }}
      py={5}
      borderRadius="md"
      maxW="3xl"
      fontSize={{ base: 'md', md: 'lg' }}
      lineHeight={1.7}
    >
      {children}
    </Box>
  );
}

export function NextLink({ to, label, blurb }: { to: string; label: string; blurb: string }) {
  return (
    <RouterLink to={to}>
      <Flex
        mt={{ base: 16, md: 24 }}
        p={{ base: 6, md: 8 }}
        bg="ink"
        color="paper"
        borderRadius="xl"
        justify="space-between"
        align="center"
        gap={6}
        transition="transform 0.15s"
        _hover={{ transform: 'translateY(-2px)' }}
      >
        <Box>
          <Text fontSize="sm" textTransform="uppercase" letterSpacing="0.08em" opacity={0.7}>
            Next
          </Text>
          <Heading as="span" display="block" fontSize={{ base: '2xl', md: '3xl' }} mt={1}>
            {label}
          </Heading>
          <Text mt={2} opacity={0.8}>
            {blurb}
          </Text>
        </Box>
        <Text fontSize="4xl" aria-hidden>
          →
        </Text>
      </Flex>
    </RouterLink>
  );
}
