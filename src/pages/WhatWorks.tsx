import { useState, type ReactNode } from 'react';
import { Box, Heading, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Callout, Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz } from '../components/Quiz';

const myths: { myth: string; fact: ReactNode }[] = [
  {
    myth: 'People with records make worse employees.',
    fact: (
      <>
        Among 1.3 million military enlistees, those with felony records were no more likely to be discharged for poor
        performance, and they were promoted faster and to higher ranks <Cite id="lundquist2018" />.
      </>
    ),
  },
  {
    myth: 'Hiring discrimination is a thing of the past.',
    fact: (
      <>
        A 2022 study of 83,000+ applications found Black applicants still heard back less from major U.S. employers{' '}
        <Cite id="kline2022" />, and decades of experiments show no overall decline <Cite id="quillian2023" />.
      </>
    ),
  },
  {
    myth: 'Ban the Box fixed the problem.',
    fact: (
      <>
        Hiding records widened the racial callback gap <Cite id="agan2018" />, and Seattle's law did little to help
        people with records find work <Cite id="rose2021" />.
      </>
    ),
  },
  {
    myth: "Employers just won't hire people with records.",
    fact: (
      <>
        39% of businesses were already willing, and more than half became willing when offered insurance or a single
        performance review <Cite id="cullen2023" />.
      </>
    ),
  },
  {
    myth: 'Only a small number of people have records.',
    fact: (
      <>
        About 8% of U.S. adults, and about a third of Black men, had a felony conviction in 2010{' '}
        <Cite id="shannon2017" />. Counting arrests, roughly one in three adults has some kind of record{' '}
        <Cite id="politifact2017" />.
      </>
    ),
  },
  {
    myth: "Once you've served your time, you're done paying.",
    fact: (
      <>
        Prison is associated with about a 40% drop in earnings, and the losses last for years after release{' '}
        <Cite id="western2010" />.
      </>
    ),
  },
];

function WhatWorks() {
  return (
    <Page
      path="/what-works"
      kicker="What works"
      title="Myths, evidence, and what you can do"
      intro="Some common beliefs about people with records don't survive contact with the data. Here's what does, and where you fit in."
    >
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

      <Section title="Why Ban the Box wasn't enough">
        <Prose>
          <Text>
            Ban the Box changed what applicants have to <em>disclose</em>. It didn't change how employers{' '}
            <em>decide</em>. Employers adapted by moving background checks later in the process, or by guessing who had a
            record based on race <Cite id={['agan2018', 'rose2021']} />. The most promising ideas go after the decision
            itself.
          </Text>
        </Prose>
      </Section>

      <Section title="What the evidence points to">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
          <Solution
            n="1"
            title="Test employers, not just applicants"
            body={
              <>
                New York City sends matched pairs of testers to apply at local employers, using the same method as
                audit studies to <em>catch</em> discrimination rather than just measure it <Cite id="nyc2015" />. Since
                discrimination is concentrated in certain companies, testing can find them <Cite id="kline2022" />.
              </>
            }
          />
          <Solution
            n="2"
            title="Make hiring more structured"
            body={
              <>
                Asking every applicant the same interview questions, scoring them on a set rubric, and having companies
                check their own callback rates by race all leave less room for gut-feeling bias. These are proposals
                that follow from the audit research rather than tested fixes, but they target the decision where the
                bias happens.
              </>
            }
          />
          <Solution
            n="3"
            title="Address employers' actual worries"
            body={
              <>
                Offering crime and safety insurance or a single performance review raised willingness to hire to over
                50%, and at far lower cost than wage subsidies. After the study, one staffing platform changed its
                policies and opened more than 12,000 jobs to people with records <Cite id="cullen2023" />.
              </>
            }
          />
          <Solution
            n="4"
            title="Start upstream"
            body={
              <>
                Because hiring, poverty, and incarceration feed each other, shifting some prison spending into job
                training and employment in poor neighborhoods could reach people before the cycle begins{' '}
                <Cite id="western2010" />.
              </>
            }
          />
        </SimpleGrid>
      </Section>

      <Section title="Test yourself">
        <ChoiceQuiz
          question="Employers were hesitant to hire workers with records. Which option raised their willingness the most for the least money?"
          options={['Paying part of the worker’s wages', 'Crime and safety insurance', 'Banning the box', 'Nothing worked']}
          correct={1}
          reveal={
            <Text>
              Insurance (along with a performance review or a narrower background check) raised willingness to over
              50%. Wage subsidies worked similarly, but at a much higher cost <Cite id="cullen2023" />. Addressing what
              employers are actually afraid of works better than hiding information from them.
            </Text>
          }
        />
      </Section>

      <Section title="What you can do">
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
          <Action
            who="As a job seeker"
            items={[
              'Find out whether your state or city has a fair-chance hiring law and what it covers.',
              'If you have a record, know when an employer is allowed to ask about it.',
            ]}
          />
          <Action
            who="As a future employee or manager"
            items={[
              'Ask whether your company uses structured interviews and standard scoring.',
              'Push for second-chance hiring, and for judging people on job-relevant history only.',
              'When you’re the one hiring, notice the shortcuts you take.',
            ]}
          />
          <Action
            who="As a community member"
            items={[
              'Support local reentry organizations and fair-chance employers.',
              'Back enforcement, like employer testing programs, not just laws on paper.',
              'Share the experiment on this site with someone who thinks hiring is purely about merit.',
            ]}
          />
        </SimpleGrid>
        <Box mt={8}>
          <Callout>
            A good place to start: the National Employment Law Project's{' '}
            <Link href="https://www.nelp.org/insights-research/ban-the-box-fair-chance-hiring-state-and-local-guide/" target="_blank" rel="noreferrer" color="accent" fontWeight={600}>
              guide to fair-chance laws by state and city
            </Link>{' '}
            <Cite id="avery2021" />.
          </Callout>
        </Box>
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
      h={{ base: '230px', md: '250px' }}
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
            Tap to see the facts ↻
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

function Solution({ n, title, body }: { n: string; title: string; body: ReactNode }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
      <Text fontFamily="heading" fontSize="3xl" fontWeight={700} color="good" lineHeight={1}>
        {n}
      </Text>
      <Heading as="h3" fontSize="xl" mt={3}>
        {title}
      </Heading>
      <Text mt={2} lineHeight={1.7}>
        {body}
      </Text>
    </Box>
  );
}

function Action({ who, items }: { who: string; items: string[] }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
      <Heading as="h3" fontSize="lg">
        {who}
      </Heading>
      <Stack as="ul" gap={2} mt={3} pl={5} listStyleType="disc">
        {items.map((it) => (
          <Text as="li" key={it} lineHeight={1.6}>
            {it}
          </Text>
        ))}
      </Stack>
    </Box>
  );
}

export default WhatWorks;
