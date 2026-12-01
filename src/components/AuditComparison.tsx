import { useEffect, useState } from 'react';
import { Box, Button, Flex, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from './Cite';
import { APPLICATIONS, drawOutcomes, expectedCallbacks, profiles, type Profile } from '../data/experiment';

const TICK_MS = 180;
const SHARED = ['Age 23', 'High school diploma', 'Same work history'];

type Outcomes = Record<Profile['id'], boolean[]>;

/**
 * Four matched applicants side by side. One button sends all four to 20 jobs at
 * once, so the reader sees the gap form across the row instead of one applicant
 * at a time.
 */
function AuditComparison() {
  const [outcomes, setOutcomes] = useState<Outcomes | null>(null);
  const [shown, setShown] = useState(0);
  const running = outcomes !== null && shown < APPLICATIONS;
  const done = outcomes !== null && shown >= APPLICATIONS;

  useEffect(() => {
    if (!outcomes || shown >= APPLICATIONS) return;
    const timer = window.setTimeout(() => setShown((n) => n + 1), TICK_MS);
    return () => window.clearTimeout(timer);
  }, [outcomes, shown]);

  const run = () => {
    const next = Object.fromEntries(profiles.map((p) => [p.id, drawOutcomes(p)])) as Outcomes;
    setOutcomes(next);
    setShown(0);
  };

  return (
    <Stack gap={6} my={8}>
      <SimpleGrid columns={{ base: 2, lg: 4 }} gap={{ base: 2.5, md: 4 }}>
        {profiles.map((p) => {
          const list = outcomes?.[p.id] ?? [];
          const hits = list.slice(0, shown).filter(Boolean).length;
          return (
            <Box key={p.id} bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={{ base: 3, md: 5 }}>
              <Stack gap={1} fontSize={{ base: "xs", md: "sm" }}>
                {SHARED.map((r) => (
                  <Text key={r} color="muted">
                    {r}
                  </Text>
                ))}
                <Text fontWeight={700} bg="accentSoft" color="accent" px={2} py={1} borderRadius="md" mt={1}>
                  {p.race}
                </Text>
                <Text fontWeight={700} bg="accentSoft" color="accent" px={2} py={1} borderRadius="md">
                  {p.record ? 'Felony conviction' : 'No criminal record'}
                </Text>
              </Stack>

              {/* One square per job application. */}
              <SimpleGrid columns={{ base: 5, md: 10 }} gap="4px" mt={5}>
                {Array.from({ length: APPLICATIONS }, (_, i) => {
                  const resolved = outcomes !== null && i < shown;
                  const hit = resolved && list[i];
                  return (
                    <Box
                      key={i}
                      h="14px"
                      borderRadius="3px"
                      bg={hit ? 'good' : resolved ? 'line' : 'transparent'}
                      border="1px solid"
                      borderColor={hit ? 'good' : 'line'}
                      transition="background 0.2s"
                    />
                  );
                })}
              </SimpleGrid>

              <Flex mt={4} align="baseline" gap={2} minH="44px">
                <Text fontFamily="heading" fontSize="4xl" fontWeight={700} lineHeight={1} color={outcomes ? 'ink' : 'line'}>
                  {outcomes ? hits : '–'}
                </Text>
                <Text fontSize="sm" color="muted">
                  of {APPLICATIONS} called back
                </Text>
              </Flex>
            </Box>
          );
        })}
      </SimpleGrid>

      <Flex align="center" gap={5} wrap="wrap">
        <Button size="lg" bg="accent" color="white" _hover={{ bg: 'ink' }} onClick={run} disabled={running}>
          {done ? 'Run it again' : `Send each applicant to ${APPLICATIONS} jobs`}
        </Button>
        <Flex gap={4} fontSize="sm" color="muted" wrap="wrap">
          <Flex align="center" gap={1.5}>
            <Box w="12px" h="12px" borderRadius="3px" bg="good" />
            Interview or job offer
          </Flex>
          <Flex align="center" gap={1.5}>
            <Box w="12px" h="12px" borderRadius="3px" bg="line" />
            No response
          </Flex>
        </Flex>
      </Flex>

      {done && (
        <Box className="rise-in" borderLeft="4px solid" borderColor="accent" bg="accentSoft" px={6} py={5} borderRadius="md" maxW="3xl">
          <Text fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.7}>
            A white applicant with a felony was called back about as often as a Black applicant with no record.
            Having a record cut callbacks by half for white applicants and by nearly two-thirds for Black applicants{' '}
            <Cite id="pager2003" />.
          </Text>
          <Text mt={2} fontSize="sm" color="muted">
            Each run shows about {profiles.map((p) => expectedCallbacks(p)).join(', ')} interviews or offers per{' '}
            {APPLICATIONS} applications, matching the real study's rates. Which jobs respond is random.
          </Text>
        </Box>
      )}
    </Stack>
  );
}

export default AuditComparison;
