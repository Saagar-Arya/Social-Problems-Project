import { useState, type ReactNode } from 'react';
import { Box, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Callout, Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz, GuessQuiz } from '../components/Quiz';

type Node = { short: string; title: string; stat: string; body: ReactNode };

/** The cycle from Paper 4: hiring discrimination, poverty, and incarceration feed each other. */
const cycle: Node[] = [
  {
    short: 'Fewer callbacks',
    title: 'Fewer callbacks',
    stat: '5%',
    body: (
      <>
        A Black applicant with a record got callbacks just 5% of the time, compared with 34% for a white applicant
        without one. Fewer callbacks mean a longer search for the same job <Cite id="pager2003" />.
      </>
    ),
  },
  {
    short: 'Time out of work',
    title: 'Longer stretches out of work',
    stat: '−8%',
    body: (
      <>
        A slow start is hard to recover from. Six months of unemployment at age 22 lowers wages by about 8% the following
        year, and the earnings loss lasts up to a decade <Cite id="mroz2006" />.
      </>
    ),
  },
  {
    short: 'Bad jobs',
    title: 'Taking whatever is available',
    stat: 'Bad jobs',
    body: (
      <>
        With fewer offers, people take what they can get: often what Desmond calls &ldquo;bad jobs at the bottom of the
        market,&rdquo; with low pay, few guarantees, and wages that rise and fall month to month{' '}
        <Cite id="desmond2023" page="16" />.
      </>
    ),
  },
  {
    short: 'Poverty',
    title: 'Poverty piles up',
    stat: 'A knot',
    body: (
      <>
        Poverty isn't one problem. Desmond describes it as &ldquo;a tight knot of social maladies&rdquo; in which
        scarcity, poor health, and incarceration pile on one another <Cite id="desmond2023" page="23" />.
      </>
    ),
  },
  {
    short: 'Prison',
    title: 'Higher risk of incarceration',
    stat: '27%',
    body: (
      <>
        Incarceration falls mostly on the poor. Some people are jailed simply because they &ldquo;missed a payment or
        can&rsquo;t make bail&rdquo; <Cite id="desmond2023" page="20" />. Among men born in the late 1970s, about 27% of
        Black men had been to prison by age 34, compared with about 5% of white men <Cite id="western2010" />.
      </>
    ),
  },
  {
    short: 'A record',
    title: 'A record that follows you',
    stat: '−40%',
    body: (
      <>
        Time in prison is associated with about a 40% drop in earnings, along with lower wages, shorter job tenure, and
        more unemployment, and the losses last <Cite id="western2010" />. The record then goes on the next application,
        and the cycle starts again.
      </>
    ),
  },
];

function Ripple() {
  const [active, setActive] = useState(0);

  return (
    <Page
      path="/ripple-effect"
      kicker="The ripple effect"
      title="A missed callback doesn't stay small"
      intro="Hiring discrimination is tangled up with two other big social problems: poverty and mass incarceration. Each one feeds the others."
    >
      <Section title="The cycle">
        <Text color="muted" mb={6} maxW="3xl">
          Click each step to see how it leads to the next.
        </Text>
        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 8, lg: 12 }} alignItems="center">
          <CycleWheel active={active} onSelect={setActive} />
          <Box
            key={active}
            className="rise-in"
            bg="card"
            border="1px solid"
            borderColor="line"
            borderRadius="xl"
            p={{ base: 6, md: 8 }}
            minH={{ lg: '320px' }}
          >
            <Text fontSize="xs" fontWeight={700} textTransform="uppercase" letterSpacing="0.1em" color="muted">
              Step {active + 1} of {cycle.length}
            </Text>
            <Text fontFamily="heading" fontSize="5xl" fontWeight={700} color="accent" lineHeight={1.1} mt={3}>
              {cycle[active].stat}
            </Text>
            <Heading as="h3" fontSize="2xl" mt={2}>
              {cycle[active].title}
            </Heading>
            <Text mt={3} lineHeight={1.75}>
              {cycle[active].body}
            </Text>
            <Box
              as="button"
              mt={6}
              fontWeight={600}
              color="accent"
              onClick={() => setActive((active + 1) % cycle.length)}
            >
              Next: {cycle[(active + 1) % cycle.length].short} →
            </Box>
          </Box>
        </SimpleGrid>
      </Section>

      <Section title="It doesn't stop with one person">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
          <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
            <Heading as="h3" fontSize="xl">
              Families
            </Heading>
            <Text mt={2} lineHeight={1.7}>
              By 2008, about one in nine Black children had a parent in prison or jail. Incarceration is strongly linked
              to divorce, separation, and behavioral problems in children <Cite id="western2010" />.
            </Text>
          </Box>
          <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
            <Heading as="h3" fontSize="xl">
              Neighborhoods
            </Heading>
            <Text mt={2} lineHeight={1.7}>
              Incarceration is concentrated in a small number of the most disadvantaged neighborhoods, and high
              incarceration predicts those neighborhoods becoming even more disadvantaged later{' '}
              <Cite id="sampson2010" />.
            </Text>
          </Box>
        </SimpleGrid>
      </Section>

      <Section title="Test yourself">
        <Stack gap={6}>
          <GuessQuiz
            question="Among men in the bottom fifth of earners in 1986 who were never incarcerated, about two-thirds had moved up 20 years later. What share of those who were incarcerated moved up?"
            answer={25}
            initial={50}
            reveal={
              <Text>
                About one in four, compared with nearly two-thirds of men who were never incarcerated{' '}
                <Cite id="western2010" />. Prison doesn't just interrupt a career; it can lock someone at the bottom.
              </Text>
            }
          />
          <ChoiceQuiz
            question="By 2008, how many Black children in the U.S. had a parent in prison or jail?"
            options={['About 1 in 100', 'About 1 in 40', 'About 1 in 9', 'About 1 in 2']}
            correct={2}
            reveal={
              <Text>
                About one in nine <Cite id="western2010" />. When a parent comes home with a record and can't find
                steady work, the whole household feels it.
              </Text>
            }
          />
        </Stack>
      </Section>

      <Section title="So where does it start?">
        <Prose>
          <Text>
            It's tempting to think of hiring discrimination as a single decision an employer makes while reading an
            application. That decision matters. But by the time it happens, poverty and incarceration have already
            shaped who is applying and what's on their record.
          </Text>
          <Text>
            The research mostly shows these problems moving <em>together</em> rather than in a neat order, which means
            hiring rules alone probably can't close the gap. Progress on one depends on progress on the others.
          </Text>
        </Prose>
        <Box mt={6}>
          <Callout tone="good">
            <strong>An upstream idea:</strong> move part of the money spent on prisons into job training and employment
            in poor neighborhoods, reaching people before the cycle starts <Cite id="western2010" />.
          </Callout>
        </Box>
      </Section>
    </Page>
  );
}

/** Six steps placed around a circle; an arrow ring implies the loop. */
function CycleWheel({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const n = cycle.length;
  return (
    <Box position="relative" w="100%" maxW="460px" mx="auto" style={{ aspectRatio: '1 / 1' }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} aria-hidden>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#c9bfb2" />
          </marker>
        </defs>
        {cycle.map((_, i) => {
          // Arc segment between consecutive nodes, inset so it doesn't run under the buttons.
          const a1 = ((i + 0.28) / n) * 2 * Math.PI - Math.PI / 2;
          const a2 = ((i + 0.72) / n) * 2 * Math.PI - Math.PI / 2;
          const r = 38;
          const x1 = 50 + r * Math.cos(a1);
          const y1 = 50 + r * Math.sin(a1);
          const x2 = 50 + r * Math.cos(a2);
          const y2 = 50 + r * Math.sin(a2);
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke="#c9bfb2"
              strokeWidth="1"
              markerEnd="url(#arrow)"
            />
          );
        })}
      </svg>
      <Flex position="absolute" inset={0} align="center" justify="center" direction="column" pointerEvents="none">
        <Text fontFamily="heading" fontSize={{ base: 'lg', md: 'xl' }} fontWeight={700}>
          The cycle
        </Text>
        <Text fontSize="xs" color="muted">
          click a step
        </Text>
      </Flex>
      {cycle.map((node, i) => {
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        const left = 50 + 38 * Math.cos(angle);
        const top = 50 + 38 * Math.sin(angle);
        const isActive = i === active;
        return (
          <Box
            as="button"
            key={node.short}
            position="absolute"
            style={{ left: `${left}%`, top: `${top}%`, transform: 'translate(-50%, -50%)' }}
            w={{ base: '92px', md: '112px' }}
            py={{ base: 2, md: 2.5 }}
            px={2}
            borderRadius="lg"
            fontSize={{ base: 'xs', md: 'sm' }}
            fontWeight={600}
            lineHeight={1.2}
            bg={isActive ? 'accent' : 'card'}
            color={isActive ? 'white' : 'ink'}
            border="1.5px solid"
            borderColor={isActive ? 'accent' : 'line'}
            boxShadow={isActive ? '0 8px 20px rgba(180,67,43,0.25)' : 'none'}
            transition="all 0.2s"
            _hover={{ borderColor: 'accent' }}
            onClick={() => onSelect(i)}
            aria-pressed={isActive}
          >
            <Box fontSize="10px" opacity={0.7}>
              {i + 1}
            </Box>
            {node.short}
          </Box>
        );
      })}
    </Box>
  );
}

export default Ripple;
