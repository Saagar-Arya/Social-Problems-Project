import { useEffect, useRef } from 'react';
import { Box, Flex, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { useSearchParams } from 'react-router-dom';
import { Page, Prose, Section } from '../components/Page';
import { sources, type Source, type SourceKey } from '../data/sources';

const yearOf = (s: Source) => {
  const m = s.full.match(/\b(19|20)\d{2}\b/);
  return m ? Number(m[0]) : 0;
};

const RECENT_CUTOFF = 2021;

function Sources() {
  const [params] = useSearchParams();
  const highlight = params.get('s') as SourceKey | null;
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  // Jump to the cited source when arriving from an in-text citation.
  useEffect(() => {
    if (!highlight) return;
    const el = refs.current[highlight];
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  }, [highlight]);

  const entries = (Object.entries(sources) as [SourceKey, Source][]).sort((a, b) => a[1].full.localeCompare(b[1].full));
  const research = entries.filter(([, s]) => s.research);
  const recentResearch = research.filter(([, s]) => yearOf(s) >= RECENT_CUTOFF);

  return (
    <Page
      path="/sources"
      kicker="Sources"
      title="Where these numbers come from"
      intro="Every statistic on this site comes from one of the sources below. Click any citation on the site to jump straight to it."
    >
      <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} maxW="3xl">
        <Count n={entries.length} label="sources in total" />
        <Count n={research.length} label="peer-reviewed research articles" />
        <Count n={recentResearch.length} label={`research articles published ${RECENT_CUTOFF} or later`} />
      </SimpleGrid>

      <Section title="References">
        <Flex gap={4} mb={6} wrap="wrap" fontSize="sm">
          <Legend color="accent" label="Peer-reviewed research article (tests hypotheses with data)" />
          <Legend color="good" label={`Published ${RECENT_CUTOFF} or later`} />
        </Flex>
        <Stack gap={3} maxW="4xl">
          {entries.map(([key, s]) => {
            const recent = yearOf(s) >= RECENT_CUTOFF;
            const isHighlighted = key === highlight;
            return (
              <Box
                key={key}
                ref={(el: HTMLDivElement | null) => {
                  refs.current[key] = el;
                }}
                p={5}
                bg={isHighlighted ? 'accentSoft' : 'card'}
                border="1px solid"
                borderColor={isHighlighted ? 'accent' : 'line'}
                borderRadius="lg"
                transition="background 0.3s"
              >
                <Flex gap={2} wrap="wrap" mb={2}>
                  <Tag color="muted">{s.kind}</Tag>
                  {s.research && <Tag color="accent">Peer-reviewed research</Tag>}
                  {s.research && recent && <Tag color="good">{`${RECENT_CUTOFF}+`}</Tag>}
                </Flex>
                <Text lineHeight={1.65} pl={6} textIndent="-1.5rem">
                  {s.full}
                </Text>
                {s.url && (
                  <Link href={s.url} target="_blank" rel="noreferrer" fontSize="sm" color="accent" mt={2} wordBreak="break-all">
                    {s.url}
                  </Link>
                )}
              </Box>
            );
          })}
        </Stack>
      </Section>

      <Section title="About this project">
        <Prose>
          <Text>
            This site was built as a final project for SOCIOL 210: Contemporary Social Problems at Duke University. Its
            goal is to explain hiring discrimination against Black job seekers and people with criminal records to
            people who haven't studied it, especially students who are about to enter the job market themselves.
          </Text>
          <Text>
            The experiment on the home page uses the callback rates from Pager's 2003 study. Each run shows the number
            of callbacks that rate predicts for 20 applications; which jobs call back is randomized.
          </Text>
        </Prose>
      </Section>
    </Page>
  );
}

function Count({ n, label }: { n: number; label: string }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={5}>
      <Text fontFamily="heading" fontSize="4xl" fontWeight={700} color="accent" lineHeight={1}>
        {n}
      </Text>
      <Text mt={2} color="muted" fontSize="sm">
        {label}
      </Text>
    </Box>
  );
}

function Tag({ color, children }: { color: string; children: string }) {
  return (
    <Text
      as="span"
      fontSize="xs"
      fontWeight={700}
      px={2}
      py={0.5}
      borderRadius="full"
      border="1px solid"
      borderColor={color}
      color={color}
    >
      {children}
    </Text>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <Flex align="center" gap={2}>
      <Box w="10px" h="10px" borderRadius="full" bg={color} />
      <Text color="muted">{label}</Text>
    </Flex>
  );
}

export default Sources;
