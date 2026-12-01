import { Box, Flex, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from './Cite';
import { APPLICATIONS, expectedCallbacks, profiles } from '../data/experiment';

const SHARED = ['Age 23', 'High school diploma', 'Same work history'];

/**
 * Four matched applicants side by side. Each card has one box per job
 * application, with the first n filled to show how many were called back.
 */
function AuditComparison() {
  return (
    <Stack gap={6} my={8}>
      <SimpleGrid columns={{ base: 2, lg: 4 }} gap={{ base: 2.5, md: 4 }}>
        {profiles.map((p) => {
          const hits = expectedCallbacks(p);
          return (
            <Box key={p.id} bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={{ base: 3, md: 5 }}>
              <Stack gap={1} fontSize={{ base: 'xs', md: 'sm' }}>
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

              <SimpleGrid columns={{ base: 5, md: 10 }} gap="4px" mt={5}>
                {Array.from({ length: APPLICATIONS }, (_, i) => (
                  <Box
                    key={i}
                    h="14px"
                    borderRadius="3px"
                    bg={i < hits ? 'good' : 'card'}
                    border="1px solid"
                    borderColor={i < hits ? 'good' : 'line'}
                  />
                ))}
              </SimpleGrid>

              <Flex mt={4} align="baseline" gap={2}>
                <Text fontFamily="heading" fontSize="4xl" fontWeight={700} lineHeight={1}>
                  {hits}
                </Text>
                <Text fontSize="sm" color="muted">
                  of {APPLICATIONS} called back
                </Text>
              </Flex>
            </Box>
          );
        })}
      </SimpleGrid>

      <Flex gap={4} fontSize="sm" color="muted" wrap="wrap">
        <Flex align="center" gap={1.5}>
          <Box w="12px" h="12px" borderRadius="3px" bg="good" />
          Interview or job offer
        </Flex>
        <Flex align="center" gap={1.5}>
          <Box w="12px" h="12px" borderRadius="3px" border="1px solid" borderColor="line" bg="card" />
          No response
        </Flex>
      </Flex>

      <Box borderLeft="4px solid" borderColor="accent" bg="accentSoft" px={6} py={5} borderRadius="md" maxW="3xl">
        <Text fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.7}>
          A white applicant with a felony was called back about as often as a Black applicant with no record. Having a
          record cut callbacks by half for white applicants and by nearly two-thirds for Black applicants{' '}
          <Cite id="pager2003" />.
        </Text>
      </Box>
    </Stack>
  );
}

export default AuditComparison;
