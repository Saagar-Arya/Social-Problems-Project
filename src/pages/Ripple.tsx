import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Box, Flex, Heading, SimpleGrid, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz } from '../components/Quiz';

type Node = { short: string; stat: string; body: ReactNode };

/** The cycle from Paper 4: hiring discrimination, poverty, and incarceration feed each other. */
const cycle: Node[] = [
  {
    short: 'Fewer callbacks',
    stat: '14%/5%',
    body: (
      <>
        With the same resume and no record, Black applicants were called back 14% of the time, compared with 34% for
        white applicants. A record cut Black applicants&rsquo; callbacks to 5% <Cite id="pager2003" />.
      </>
    ),
  },
  {
    short: 'Time out of work',
    stat: '−8%',
    body: (
      <>
        Fewer callbacks mean longer job searches and more time out of work, and that falls hardest on Black applicants
        and people with records. Time out of work early is costly for any young worker. Six months of unemployment at
        age 22 lowers wages by about 8% the following year, and the loss lasts up to a decade <Cite id="mroz2006" />.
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
    <Page
      path="/ripple-effect"
      kicker="The ripple effect"
      title="Hiring, poverty, and incarceration"
    >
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
            in a clear order, so hiring rules alone are unlikely to close the gap <Cite id="western2010" />.
          </Text>
        </Prose>
      </Section>
    </Page>
  );
}

const R = 38;
/** Gap between an arrow's ends and the boxes, in viewBox units (100 = wheel width). */
const GAP = 2.5;

const angleOf = (i: number, n: number) => (i / n) * 2 * Math.PI - Math.PI / 2;
const pointAt = (a: number) => ({ x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) });

/**
 * Six steps placed around a circle, joined by arrows. Each arrow starts and
 * ends a fixed distance from the measured edge of its boxes, so the spacing
 * looks even whatever the box sizes are.
 */
function CycleWheel({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const n = cycle.length;
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLElement | null)[]>([]);
  // Half width and half height of each box in viewBox units.
  const [halves, setHalves] = useState<{ w: number; h: number }[] | null>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const measure = () => {
      const scale = 100 / wrap.clientWidth;
      setHalves(btnRefs.current.map((b) => ({ w: ((b?.offsetWidth ?? 0) * scale) / 2, h: ((b?.offsetHeight ?? 0) * scale) / 2 })));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Is a point inside box i, padded by GAP?
  const inBox = (i: number, x: number, y: number) => {
    const c = pointAt(angleOf(i, n));
    const h = halves![i];
    return Math.abs(x - c.x) < h.w + GAP && Math.abs(y - c.y) < h.h + GAP;
  };

  const arc = (i: number) => {
    const from = angleOf(i, n);
    const to = angleOf(i + 1, n);
    let a1 = from + ((to - from) * 0.28);
    let a2 = from + ((to - from) * 0.72);
    if (halves) {
      const j = (i + 1) % n;
      const step = (to - from) / 400;
      a1 = from;
      while (a1 < to && inBox(i, pointAt(a1).x, pointAt(a1).y)) a1 += step;
      a2 = to;
      while (a2 > a1 && inBox(j, pointAt(a2).x, pointAt(a2).y)) a2 -= step;
    }
    const p1 = pointAt(a1);
    const p2 = pointAt(a2);
    return `M ${p1.x} ${p1.y} A ${R} ${R} 0 0 1 ${p2.x} ${p2.y}`;
  };

  return (
    <Box ref={wrapRef} position="relative" w="100%" maxW="460px" mx="auto" style={{ aspectRatio: '1 / 1' }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} aria-hidden>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#c9bfb2" />
          </marker>
        </defs>
        {cycle.map((_, i) => (
          <path key={i} d={arc(i)} fill="none" stroke="#c9bfb2" strokeWidth="1" markerEnd="url(#arrow)" />
        ))}
      </svg>
      {cycle.map((node, i) => {
        const p = pointAt(angleOf(i, n));
        const isActive = i === active;
        return (
          <Flex
            as="button"
            key={node.short}
            ref={(el: HTMLElement | null) => {
              btnRefs.current[i] = el;
            }}
            position="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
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
