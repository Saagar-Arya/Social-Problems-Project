import { useState, type ReactNode } from 'react';
import { Box, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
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
    myth: 'Ban the Box fixed the problem.',
    fact: (
      <>
        Hiding records widened the racial gap in callbacks <Cite id="agan2018" />, and Seattle's law had little effect{' '}
        <Cite id="rose2021" />.
      </>
    ),
  },
  {
    myth: "Employers won't hire people with records.",
    fact: (
      <>
        39% of businesses were willing, and over half were willing when offered insurance or a performance review{' '}
        <Cite id="cullen2023" />.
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
        Prison is associated with a 40% drop in earnings, and the losses last <Cite id="western2010" />.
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
            <strong>Address employer concerns.</strong> Insurance or a performance review raised willingness to hire
            people with records at lower cost than wage subsidies <Cite id="cullen2023" />.
          </Text>
          <Text as="li">
            <strong>Invest earlier.</strong> Shift some corrections spending into job training in poor neighborhoods{' '}
            <Cite id="western2010" />.
          </Text>
        </Stack>
      </Section>

      <Section title="What you can do">
        <Prose>
          <Text>
            Check whether your state or city has a fair-chance hiring law using the{' '}
            <Link
              href="https://www.nelp.org/insights-research/ban-the-box-fair-chance-hiring-state-and-local-guide/"
              target="_blank"
              rel="noreferrer"
              color="accent"
              fontWeight={600}
            >
              National Employment Law Project's guide
            </Link>{' '}
            <Cite id="avery2021" />. If you end up hiring, push for structured interviews and judge applicants on
            job-relevant history.
          </Text>
        </Prose>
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
