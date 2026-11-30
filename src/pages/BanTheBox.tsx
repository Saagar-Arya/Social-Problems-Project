import { useState, type ReactNode } from 'react';
import { Box, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Callout, Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz, GuessQuiz } from '../components/Quiz';

/**
 * How the problem was framed at each point. Paper 3's argument: the claim moved
 * from racial justice (activists) to evidence (researchers) to a business case
 * (employer groups), while the laws themselves kept spreading.
 */
const frames = {
  justice: { label: 'Justice', color: '#b4432b', desc: 'Activists frame it as racial justice and second chances' },
  evidence: { label: 'Evidence', color: '#3d5a80', desc: 'Researchers test what actually happens' },
  business: { label: 'Business', color: '#2f7d5b', desc: 'Employer groups frame it as filling jobs' },
  law: { label: 'Law', color: '#6b625a', desc: 'Governments pass or test policy' },
} as const;

type Frame = keyof typeof frames;

type Event = { year: string; frame: Frame; title: string; body: ReactNode };

const events: Event[] = [
  {
    year: '1998',
    frame: 'law',
    title: 'Hawaii goes first',
    body: (
      <>
        Hawaii passes a statewide law limiting when employers can ask about criminal records, years before the
        movement had a name <Cite id="avery2021" />.
      </>
    ),
  },
  {
    year: '2001',
    frame: 'evidence',
    title: 'The Milwaukee audit',
    body: (
      <>
        Devah Pager's testers show that a record cuts callbacks by half or more, and that a white applicant with a felony
        does about as well as a Black applicant without one. The study is published in 2003 and becomes the key statistic
        of the campaign <Cite id="pager2003" />.
      </>
    ),
  },
  {
    year: '2004',
    frame: 'justice',
    title: '"Ban the Box" gets its name',
    body: (
      <>
        All of Us or None, a movement of formerly incarcerated people and their families, launches a campaign against
        the checkbox asking applicants whether they have ever been convicted of a crime. Checking it often ended an
        application before anyone read the applicant's qualifications <Cite id="lspc" />.
      </>
    ),
  },
  {
    year: '2013',
    frame: 'justice',
    title: 'Sandra Johnson loses her job',
    body: (
      <>
        After five years as a paratransit driver, including a stint as employee of the month, Johnson is fired when new
        owners run a background check. Her record hadn't changed in those five years, and neither had her work; only her
        employer's knowledge of it had. Her story becomes the face of the campaign <Cite id="romney2017" />. The same
        year, Seattle passes its own ban-the-box law <Cite id="rose2021" />.
      </>
    ),
  },
  {
    year: '2015',
    frame: 'law',
    title: 'New York City starts testing employers',
    body: (
      <>
        A city law creates a testing program that sends matched pairs of applicants to local employers. It uses the
        same method as audit studies, but to catch discrimination rather than just measure it{' '}
        <Cite id="nyc2015" />.
      </>
    ),
  },
  {
    year: '2016',
    frame: 'evidence',
    title: 'The backfire study',
    body: (
      <>
        An early version of Agan and Starr's experiment finds that the laws helped applicants with records, but that
        the racial gap in callbacks grew once employers couldn't see records <Cite id="agan2018" />. The same finding
        gets covered two very different ways (see below).
      </>
    ),
  },
  {
    year: '2017',
    frame: 'law',
    title: "California's Fair Chance Act",
    body: (
      <>
        After formerly incarcerated people, Johnson among them, testify at the state Capitol, California bars most
        employers from asking about criminal history until after a conditional job offer <Cite id="romney2017" />.
      </>
    ),
  },
  {
    year: '2018',
    frame: 'business',
    title: 'HR makes the business case',
    body: (
      <>
        The Society for Human Resource Management and the libertarian Charles Koch Institute survey workers and managers
        and promote hiring people with records as good business. Most managers who had hired workers with records rated
        them as at least as good as other hires <Cite id="shrm2018" />.
      </>
    ),
  },
  {
    year: '2021',
    frame: 'evidence',
    title: 'Seattle, revisited',
    body: (
      <>
        A careful study of Seattle's 2013 law finds it did little to improve job outcomes for people with records.
        Employers may simply have waited until later in the process to run background checks <Cite id="rose2021" />. By
        now, dozens of cities and states have fair-chance laws <Cite id="avery2021" />.
      </>
    ),
  },
  {
    year: '2022',
    frame: 'business',
    title: 'The labor shortage',
    body: (
      <>
        With jobs going unfilled, employers turn to people with records. NPR presents second-chance hiring mostly as a
        fix for the shortage, and notes the worry that these opportunities could fade once the job market cools{' '}
        <Cite id="herring2022" />.
      </>
    ),
  },
  {
    year: '2023',
    frame: 'evidence',
    title: 'What actually changes employers’ minds',
    body: (
      <>
        A field experiment with nearly a thousand businesses finds that 39% are willing to work with someone who has a
        record. That rises to over 50% when they're offered crime and safety insurance, a single performance review, or a
        more limited background check <Cite id="cullen2023" />.
      </>
    ),
  },
];

function BanTheBox() {
  const [filter, setFilter] = useState<Frame | 'all'>('all');
  const visible = events.filter((e) => filter === 'all' || e.frame === filter);

  return (
    <Page
      path="/ban-the-box"
      kicker="Ban the Box"
      title="The fight over one checkbox"
      intro="How formerly incarcerated activists turned a single box on a job application into a national movement, and how the story changed as different groups took it over."
    >
      <Section title="How a problem gets noticed">
        <Prose>
          <Text>
            Social problems don't announce themselves. Someone has to make a <strong>claim</strong> that something is
            wrong and convince others to care. Successful claims usually have three parts: a memorable{' '}
            <strong>name</strong>, a <strong>typical example</strong> that puts a face on it, and{' '}
            <strong>statistics</strong> that show it's widespread <Cite id="best2017" />.
          </Text>
        </Prose>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} mt={6}>
          <Recipe step="The name" body={'"Ban the Box." Short, visual, and it points straight at the fix.'} />
          <Recipe step="The face" body="Sandra Johnson, fired after five good years on the job when a background check turned up her old record." />
          <Recipe step="The numbers" body="Audit studies like Pager's showing that a record cuts callbacks by half or more." />
        </SimpleGrid>
      </Section>

      <Section title="Timeline">
        <Text color="muted" mb={4}>
          Filter by how the problem was being framed:
        </Text>
        <Flex gap={2} wrap="wrap" mb={8}>
          <FilterChip active={filter === 'all'} color="#1c1917" onClick={() => setFilter('all')}>
            All
          </FilterChip>
          {(Object.keys(frames) as Frame[]).map((f) => (
            <FilterChip key={f} active={filter === f} color={frames[f].color} onClick={() => setFilter(f)}>
              {frames[f].label}
            </FilterChip>
          ))}
        </Flex>
        {filter !== 'all' && (
          <Text mb={6} fontStyle="italic" color="muted">
            {frames[filter].desc}.
          </Text>
        )}

        <Box position="relative" pl={{ base: 6, md: 10 }} maxW="3xl">
          <Box position="absolute" left={{ base: '7px', md: '11px' }} top={2} bottom={2} w="2px" bg="line" />
          <Stack gap={8}>
            {visible.map((e) => (
              <Box key={e.year + e.title} position="relative" className="rise-in">
                <Box
                  position="absolute"
                  left={{ base: '-24px', md: '-36px' }}
                  top="6px"
                  w="16px"
                  h="16px"
                  borderRadius="full"
                  bg={frames[e.frame].color}
                  border="3px solid"
                  borderColor="paper"
                />
                <Flex align="baseline" gap={3} wrap="wrap">
                  <Text fontFamily="heading" fontSize="2xl" fontWeight={700}>
                    {e.year}
                  </Text>
                  <Text
                    fontSize="xs"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.08em"
                    color={frames[e.frame].color}
                  >
                    {frames[e.frame].label}
                  </Text>
                </Flex>
                <Heading as="h3" fontSize="xl" mt={1}>
                  {e.title}
                </Heading>
                <Text mt={2} lineHeight={1.75}>
                  {e.body}
                </Text>
              </Box>
            ))}
          </Stack>
        </Box>
      </Section>

      <Section title="Same study, two headlines">
        <Prose>
          <Text>
            When the 2016 backfire study came out, two outlets with very different readers took opposite lessons from
            it. The news media rarely just relays a claim; it shortens, dramatizes, and reframes it for its audience{' '}
            <Cite id="best2017" />.
          </Text>
        </Prose>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} mt={6}>
          <Headline
            outlet="Mother Jones"
            audience="Progressive readers"
            headline={'"‘Ban the Box’ Helps Ex-Cons Find Work, but May Hurt Prospects for Law-Abiding Blacks"'}
            takeaway="The problem is employers' racial bias. The laws helped people with records but exposed how employers treat Black applicants."
            cite={<Cite id="patterson2016" />}
          />
          <Headline
            outlet="JD Supra"
            audience="Lawyers and employers"
            headline={'"Will ‘Ban the Box’ Backfire?"'}
            takeaway="Written by a lawyer who represents employers, it argued the laws may be unnecessary and may hurt the people they're meant to help, pointing to a similar study that found employment fell for groups more likely to have records."
            cite={<Cite id="crotty2016" />}
          />
        </SimpleGrid>
      </Section>

      <Section title="Who owns the problem?">
        <Prose>
          <Text>
            At first, the experts were formerly incarcerated people themselves, whose authority came from living it{' '}
            <Cite id="lspc" />. After 2016, coverage leaned more on researchers. By 2018, HR groups and business-minded
            think tanks were leading the message, framing second-chance hiring as a way to fill jobs{' '}
            <Cite id="shrm2018" />.
          </Text>
          <Text>
            That business framing reaches more people than a racial-justice argument, but it has costs. It leaves race
            out entirely, and it only works while employers are short on workers <Cite id="herring2022" />.
          </Text>
        </Prose>
        <Box mt={6}>
          <Callout>
            <strong>Say vs. do:</strong> in the SHRM survey, about half of respondents said they'd be willing to work
            alongside someone with a record, but only 33% of managers and 37% of HR professionals said they'd be willing
            to hire one <Cite id="shrm2018" />. Experiments that track what employers actually do find that a record
            still cuts callbacks <Cite id="agan2018" />.
          </Callout>
        </Box>
      </Section>

      <Section title="Test yourself">
        <Stack gap={6}>
          <ChoiceQuiz
            question="After Ban the Box laws hid criminal records from employers, what happened to the gap between white and Black applicants?"
            options={['It disappeared', 'It stayed about the same', 'It got much bigger', 'It flipped: Black applicants got more callbacks']}
            correct={2}
            reveal={
              <Text>
                Before the laws, white applicants at affected employers got about 7% more callbacks than similar Black
                applicants. After, they got about 45% more <Cite id="agan2018" />. The likely reason: without the box,
                some employers guessed who had a record based on race. Hiding the information didn't remove the
                assumption.
              </Text>
            }
          />
          <GuessQuiz
            question="In the 2018 SHRM survey, what percent of managers said they were willing to hire someone with a criminal record?"
            answer={33}
            initial={50}
            reveal={
              <Text>
                Just 33% of managers (and 37% of HR professionals) said they were willing; most of the rest were
                undecided. They named legal liability and customer reactions as barriers <Cite id="shrm2018" />.
              </Text>
            }
          />
        </Stack>
      </Section>
    </Page>
  );
}

function Recipe({ step, body }: { step: string; body: string }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={5}>
      <Text fontSize="xs" fontWeight={700} textTransform="uppercase" letterSpacing="0.08em" color="accent">
        {step}
      </Text>
      <Text mt={2}>{body}</Text>
    </Box>
  );
}

function FilterChip({
  active,
  color,
  onClick,
  children,
}: {
  active: boolean;
  color: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Box
      as="button"
      onClick={onClick}
      px={4}
      py={1.5}
      borderRadius="full"
      fontSize="sm"
      fontWeight={600}
      border="1.5px solid"
      style={{ borderColor: color, background: active ? color : 'transparent', color: active ? '#fff' : color }}
      aria-pressed={active}
    >
      {children}
    </Box>
  );
}

function Headline({
  outlet,
  audience,
  headline,
  takeaway,
  cite,
}: {
  outlet: string;
  audience: string;
  headline: string;
  takeaway: string;
  cite: ReactNode;
}) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
      <Flex justify="space-between" align="baseline" gap={3} wrap="wrap">
        <Text fontWeight={800} textTransform="uppercase" letterSpacing="0.06em" fontSize="sm">
          {outlet}
        </Text>
        <Text fontSize="xs" color="muted">
          Audience: {audience}
        </Text>
      </Flex>
      <Text fontFamily="heading" fontSize="xl" fontWeight={600} mt={4} lineHeight={1.35}>
        {headline}
      </Text>
      <Text mt={4} color="muted">
        <strong>The takeaway:</strong> {takeaway}
      </Text>
      <Text mt={3} fontSize="sm">
        {cite}
      </Text>
    </Box>
  );
}

export default BanTheBox;
