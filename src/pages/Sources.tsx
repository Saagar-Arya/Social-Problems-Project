import { useEffect, useRef } from 'react';
import { Box, Link, Stack, Text } from '@chakra-ui/react';
import { useSearchParams } from 'react-router-dom';
import { Page, Section } from '../components/Page';
import { sources, type Source, type SourceKey } from '../data/sources';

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

  return (
    <Page
      path="/sources"
      kicker="Sources"
      title="Sources"
    >
      <Section>
        <Stack gap={3} maxW="4xl">
          {entries.map(([key, s]) => {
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

      <Section title="Use of AI">
        <Text maxW="3xl" lineHeight={1.7}>
          I used Claude (an AI tool) to help build this website.
        </Text>
      </Section>
    </Page>
  );
}

export default Sources;
