import { useState, type ReactNode } from 'react';
import { Box, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz } from '../components/Quiz';
import Stat from '../components/Stat';

type Node = { short: string; stat: string; body: ReactNode };

/** The cycle from Paper 4: hiring discrimination, poverty, and incarceration feed each other. */
const cycle: Node[] = [
  {
    short: 'Fewer callbacks',
    stat: '5%',
    body: (
      <>
        Black applicants with a record were called back 5% of the time, compared with 34% for white applicants without
        one <Cite id="pager2003" />.
      </>
    ),
  },
  {
    short: 'Time out of work',
    stat: '−8%',
    body: (
      <>
        Six months of unemployment at age 22 lowers wages by about 8% the following year. The loss lasts up to a decade{' '}
        <Cite id="mroz2006" />.
      </>
    ),
  },
  {
    short: 'Bad jobs',
    stat: 'Low pay',
    body: (
      <>
        With fewer offers, people take &ldquo;bad jobs at the bottom of the market&rdquo; with low pay and few
        guarantees <Cite id="desmond2023" page="16" />.
      </>
    ),
  },
  {
    short: 'Poverty',
    stat: 'A knot',
    body: (
      <>
        Poverty is &ldquo;a tight knot of social maladies&rdquo; where scarcity, poor health, and incarceration pile on
        one another <Cite id="desmond2023" page="23" />.
      </>
    ),
  },
  {
    short: 'Prison',
    stat: '27%',
    body: (
      <>
        Incarceration falls mostly on the poor. About 27% of Black men born in the late 1970s had been to prison by age
        34, compared with 5% of white men <Cite id="western2010" />.
      </>
    ),
  },
  {
    short: 'A record',
    stat: '−40%',
    body: (
      <>
        Time in prison is associated with a 40% drop in earnings <Cite id="western2010" />. The record then appears on
        the next application.
      </>
    ),
  },
];

function Ripple() {
  const [active, setActive] = useState(0);

  return (
    <Page path="/ripple-effect" kicker="The ripple effect" title="Hiring, poverty, and incarceration">
      <Section>
        <Prose>
          <Text>
            Hiring discrimination is hard to separate from poverty and mass incarceration, because each one feeds the
            others. Click each step to follow the cycle.
          </Text>
        </Prose>
        <Box maxW="sm" mt={6}>
          <Stat
            value="8%"
            label="Share of U.S. adults with a felony conviction in 2010, about 19 million people."
            cite={<Cite id="shannon2017" />}
          />
        </Box>
      </Section>

      <Section>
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
          >
            <Text fontFamily="heading" fontSize="5xl" fontWeight={700} color="accent" lineHeight={1.1}>
              {cycle[active].stat}
            </Text>
            <Heading as="h3" fontSize="2xl" mt={2}>
              {cycle[active].short}
            </Heading>
            <Text mt={3} lineHeight={1.75}>
              {cycle[active].body}
            </Text>
            <Box as="button" mt={6} fontWeight={600} color="accent" onClick={() => setActive((active + 1) % cycle.length)}>
              Next: {cycle[(active + 1) % cycle.length].short} →
            </Box>
          </Box>
        </SimpleGrid>
      </Section>

      <Section title="Families and neighborhoods">
        <ChoiceQuiz
          question="By 2008, how many Black children in the U.S. had a parent in prison or jail?"
          options={['About 1 in 100', 'About 1 in 40', 'About 1 in 9', 'About 1 in 2']}
          correct={2}
          reveal={
            <Text>
              About one in nine <Cite id="western2010" />.
            </Text>
          }
        />
        <Box mt={6}>
          <Prose>
            <Text>
              Incarceration is strongly linked to divorce, separation, and behavioral problems in children{' '}
              <Cite id="western2010" />. It is also concentrated in the most disadvantaged neighborhoods, and high
              incarceration predicts those neighborhoods becoming more disadvantaged later <Cite id="sampson2010" />.
            </Text>
          </Prose>
        </Box>
      </Section>

      <Section title="Where it starts">
        <Prose>
          <Text>
            By the time an employer looks at an application, poverty and incarceration have already shaped who is
            applying and what is on their record. The research mostly shows these problems moving together rather than
            in a clear order, so hiring rules alone are unlikely to close the gap. One proposal is to move part of the
            money spent on corrections into job training and employment in poor neighborhoods{' '}
            <Cite id="western2010" />.
          </Text>
        </Prose>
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
          return (
            <path
              key={i}
              d={`M ${50 + r * Math.cos(a1)} ${50 + r * Math.sin(a1)} A ${r} ${r} 0 0 1 ${50 + r * Math.cos(a2)} ${50 + r * Math.sin(a2)}`}
              fill="none"
              stroke="#c9bfb2"
              strokeWidth="1"
              markerEnd="url(#arrow)"
            />
          );
        })}
      </svg>
      {cycle.map((node, i) => {
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        const isActive = i === active;
        return (
          <Flex
            as="button"
            key={node.short}
            position="absolute"
            style={{
              left: `${50 + 38 * Math.cos(angle)}%`,
              top: `${50 + 38 * Math.sin(angle)}%`,
              transform: 'translate(-50%, -50%)',
            }}
            w={{ base: '92px', md: '112px' }}
            minH="48px"
            align="center"
            justify="center"
            px={2}
            borderRadius="lg"
            fontSize={{ base: 'xs', md: 'sm' }}
            fontWeight={600}
            lineHeight={1.2}
            bg={isActive ? 'accent' : 'card'}
            color={isActive ? 'white' : 'ink'}
            border="1.5px solid"
            borderColor={isActive ? 'accent' : 'line'}
            transition="all 0.2s"
            _hover={{ borderColor: 'accent' }}
            onClick={() => onSelect(i)}
            aria-pressed={isActive}
          >
            {node.short}
          </Flex>
        );
      })}
    </Box>
  );
}

export default Ripple;
