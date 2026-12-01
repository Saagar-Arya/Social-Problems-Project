import { useState, type ReactNode } from 'react';
import { Box, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Page, Prose, Section } from '../components/Page';

const myths: { myth: string; fact: ReactNode }[] = [
  {
    myth: 'People with records make worse employees.',
    fact: (
      <>
        Among 1.3 million military enlistees, those with felony records were no more likely to be discharged for poor
        performance, and were promoted faster <Cite id="lundquist2018" />.
      </>
    ),
  },
  {
    myth: 'Hiring discrimination is a thing of the past.',
    fact: (
      <>
        A 2022 study of over 83,000 applications found Black applicants still heard back less often{' '}
        <Cite id="kline2022" />.
      </>
    ),
  },
  {
    myth: 'Taking the criminal record question off job applications fixed the problem.',
    fact: (
      <>
        When employers could no longer see records, some seemed to assume Black applicants had one, and the gap between
        white and Black applicants grew <Cite id="agan2018" />.
      </>
    ),
  },
  {
    myth: 'Only a few people have records.',
    fact: (
      <>
        About 8% of U.S. adults had a felony conviction in 2010 <Cite id="shannon2017" />. Counting arrests, about one
        in three adults has a record <Cite id="politifact2017" />.
      </>
    ),
  },
  {
    myth: "Once you've served your time, you're done paying.",
    fact: (
      <>
        Prison is associated with a 40% drop in earnings, lower wages, and more unemployment. Over 20 years, about one
        in four low earners who had been incarcerated moved up, compared with nearly two-thirds of those who had not.
        Even low earners who scored in the bottom fifth on a military aptitude test did better, at 41%{' '}
        <Cite id="western2010" />.
      </>
    ),
  },
];

function WhatWorks() {
  return (
    <Page path="/what-works" kicker="What works" title="Myths and evidence">
      <Section title="Myth or fact?">
        <Text color="muted" mb={6}>
          Tap a card to flip it.
        </Text>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5}>
          {myths.map((m) => (
            <FlipCard key={m.myth} myth={m.myth} fact={m.fact} />
          ))}
        </SimpleGrid>
      </Section>

      <Section title="What the research supports">
        <Prose>
          <Text>
            Ban the Box changed what applicants disclose, not how employers decide. Approaches that target the decision
            itself look more promising.
          </Text>
        </Prose>
        <Stack as="ol" gap={4} mt={6} pl={6} maxW="3xl" fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.7} listStyleType="decimal">
          <Text as="li">
            <strong>Test employers.</strong> New York City sends matched testers to apply at local employers to catch
            discrimination <Cite id="nyc2015" />.
          </Text>
          <Text as="li">
            <strong>Standardize hiring.</strong> Structured interviews and standard scoring leave less room for bias.
          </Text>
          <Text as="li">
            <strong>Invest earlier.</strong> Shift some corrections spending into job training in poor neighborhoods{' '}
            <Cite id="western2010" />.
          </Text>
        </Stack>
      </Section>
    </Page>
  );
}

function FlipCard({ myth, fact }: { myth: string; fact: ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  return (
    // A div rather than a <button>: the fact side contains citation links,
    // which can't be nested inside a button.
    <Box
      role="button"
      tabIndex={0}
      cursor="pointer"
      textAlign="left"
      className={`flip${flipped ? ' flipped' : ''}`}
      h={{ base: '210px', md: '230px' }}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      aria-pressed={flipped}
      aria-label={flipped ? 'Show myth' : `Myth: ${myth} Show the facts.`}
    >
      <Box className="flip-inner">
        <Box className="flip-face" bg="ink" color="paper" borderRadius="xl" p={6} display="flex" flexDirection="column">
          <Text fontSize="xs" fontWeight={700} letterSpacing="0.1em" textTransform="uppercase" color="#f0a48f">
            Myth
          </Text>
          <Text fontFamily="heading" fontSize="2xl" fontWeight={600} mt={3} lineHeight={1.25} flex="1">
            &ldquo;{myth}&rdquo;
          </Text>
          <Text fontSize="sm" opacity={0.7}>
            Tap to flip ↻
          </Text>
        </Box>
        <Box
          className="flip-face flip-back"
          bg="card"
          border="1.5px solid"
          borderColor="good"
          borderRadius="xl"
          p={6}
          overflowY="auto"
        >
          <Text fontSize="xs" fontWeight={700} letterSpacing="0.1em" textTransform="uppercase" color="good">
            Fact
          </Text>
          <Text mt={3} lineHeight={1.65}>
            {fact}
          </Text>
        </Box>
      </Box>
    </Box>
  );
}

export default WhatWorks;
