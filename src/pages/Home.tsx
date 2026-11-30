import { useEffect, useState } from 'react';
import { Box, Button, Container, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import Cite from '../components/Cite';
import { Callout, Prose } from '../components/Page';
import { pages } from '../data/pages';
import {
  APPLICATIONS,
  drawOutcomes,
  expectedCallbacks,
  jobs,
  profileLabel,
  profiles,
  type Profile,
} from '../data/experiment';

type Stage = 'intro' | 'assigned' | 'applying' | 'results' | 'reveal';

const TICK_MS = 260;

function Home() {
  const [stage, setStage] = useState<Stage>('intro');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [outcomes, setOutcomes] = useState<boolean[]>([]);
  const [shown, setShown] = useState(0);
  const [tried, setTried] = useState<Profile['id'][]>([]);

  // Reveal one application result per tick while applying.
  useEffect(() => {
    if (stage !== 'applying') return;
    const timer = window.setInterval(() => setShown((n) => Math.min(n + 1, APPLICATIONS)), TICK_MS);
    return () => window.clearInterval(timer);
  }, [stage]);

  // Once every application has resolved, pause briefly, then show the result.
  useEffect(() => {
    if (stage !== 'applying' || shown < APPLICATIONS) return;
    const timer = window.setTimeout(() => setStage('results'), 500);
    return () => window.clearTimeout(timer);
  }, [stage, shown]);

  const assign = () => {
    // Prefer a version of the applicant this visitor hasn't been yet.
    const unseen = profiles.filter((p) => !tried.includes(p.id));
    const pool = unseen.length > 0 ? unseen : profiles;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setProfile(next);
    setTried((t) => (t.includes(next.id) ? t : [...t, next.id]));
    setOutcomes(drawOutcomes(next));
    setShown(0);
    setStage('assigned');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const callbacks = outcomes.slice(0, shown).filter(Boolean).length;

  return (
    <Container maxW="6xl" px={{ base: 4, md: 6 }} pt={{ base: 8, md: 14 }}>
      {stage === 'intro' && <Intro onStart={assign} />}

      {profile && stage === 'assigned' && <Assigned profile={profile} onApply={() => setStage('applying')} />}

      {profile && (stage === 'applying' || stage === 'results') && (
        <Applying
          profile={profile}
          outcomes={outcomes}
          shown={shown}
          callbacks={callbacks}
          done={stage === 'results'}
          onReveal={() => {
            setStage('reveal');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {profile && stage === 'reveal' && <Reveal you={profile} onRetry={assign} />}
    </Container>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <Stack gap={10} className="rise-in">
      <Stack gap={5} maxW="3xl">
        <Text fontSize="sm" fontWeight={600} letterSpacing="0.08em" textTransform="uppercase" color="accent">
          An experiment you can take part in
        </Text>
        <Heading as="h1" fontSize={{ base: '4xl', md: '6xl' }} lineHeight={1.05} letterSpacing="-0.02em">
          Same résumé.
          <br />
          Different callbacks.
        </Heading>
        <Text fontSize={{ base: 'lg', md: 'xl' }} color="muted">
          Most of us assume hiring is about qualifications: the best résumé gets the call. Sociologists test that
          assumption by sending out applicants who are identical on paper and changing just one thing about them. Let's
          run that experiment with you as the applicant.
        </Text>
      </Stack>

      <Box
        bg="card"
        border="1px solid"
        borderColor="line"
        borderRadius="xl"
        p={{ base: 5, md: 8 }}
        maxW="3xl"
        boxShadow="0 12px 30px rgba(28,25,23,0.06)"
      >
        <Text fontSize="xs" fontWeight={700} letterSpacing="0.1em" textTransform="uppercase" color="muted">
          Your résumé
        </Text>
        <Heading as="h2" fontSize="2xl" mt={2}>
          Entry-level job seeker, age 23
        </Heading>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={5} mt={5} fontSize="md">
          <ResumeItem label="Education" value="High school diploma" />
          <ResumeItem label="Experience" value="Steady work history in restaurants and warehouses" />
          <ResumeItem label="Skills" value="Reliable, punctual, good with customers" />
          <ResumeItem label="References" value="Available on request" />
        </SimpleGrid>
        <Text mt={6} color="muted" fontSize="sm">
          In a real audit study, every tester carries a résumé like this one, built to be equally qualified. The
          researcher then randomly assigns each tester a race and decides whether their application reveals a criminal
          record.
        </Text>
        <Button mt={6} size="lg" bg="accent" color="white" _hover={{ bg: 'ink' }} onClick={onStart}>
          Assign me a version →
        </Button>
      </Box>
    </Stack>
  );
}

function ResumeItem({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Text fontSize="xs" color="muted" textTransform="uppercase" letterSpacing="0.06em">
        {label}
      </Text>
      <Text fontWeight={500}>{value}</Text>
    </Box>
  );
}

function Assigned({ profile, onApply }: { profile: Profile; onApply: () => void }) {
  return (
    <Stack gap={8} maxW="3xl" className="rise-in">
      <Text fontSize="sm" fontWeight={600} letterSpacing="0.08em" textTransform="uppercase" color="accent">
        Your assignment
      </Text>
      <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} lineHeight={1.1}>
        You are a <Box as="span" color="accent">{profileLabel(profile).toLowerCase()}</Box>.
      </Heading>
      <Prose>
        <Text>
          Everything else about you is the same as every other tester: the same education, the same work history, the
          same polished interview manner.{' '}
          {profile.record
            ? 'The only addition is one line on your application: a felony drug conviction, with 18 months served.'
            : 'Your application shows no criminal record.'}
        </Text>
        <Text>
          You're about to apply for {APPLICATIONS} entry-level jobs around Milwaukee: cooks, cashiers, warehouse
          workers. A <strong>callback</strong> means an employer called you back for an interview or offered you the job
          on the spot.
        </Text>
      </Prose>
      <Button alignSelf="flex-start" size="lg" bg="accent" color="white" _hover={{ bg: 'ink' }} onClick={onApply}>
        Apply to {APPLICATIONS} jobs →
      </Button>
    </Stack>
  );
}

function Applying({
  profile,
  outcomes,
  shown,
  callbacks,
  done,
  onReveal,
}: {
  profile: Profile;
  outcomes: boolean[];
  shown: number;
  callbacks: number;
  done: boolean;
  onReveal: () => void;
}) {
  return (
    <Stack gap={8}>
      <Flex justify="space-between" align={{ base: 'flex-start', md: 'flex-end' }} direction={{ base: 'column', md: 'row' }} gap={4}>
        <Box>
          <Text fontSize="sm" color="muted">
            Applying as: {profileLabel(profile)}
          </Text>
          <Heading as="h1" fontSize={{ base: '3xl', md: '4xl' }}>
            {done ? 'Your job search is over.' : 'Applying…'}
          </Heading>
        </Box>
        <Flex gap={6}>
          <Counter label="Applications" value={`${shown}/${APPLICATIONS}`} />
          <Counter label="Callbacks" value={String(callbacks)} highlight />
        </Flex>
      </Flex>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={3}>
        {jobs.map((job, i) => {
          const resolved = i < shown;
          const hit = resolved && outcomes[i];
          return (
            <Box
              key={job.employer}
              p={4}
              borderRadius="lg"
              border="1px solid"
              borderColor={hit ? 'good' : 'line'}
              bg={hit ? 'goodSoft' : resolved ? 'card' : 'paper'}
              opacity={resolved ? 1 : 0.45}
              transition="all 0.25s"
            >
              <Text fontWeight={600} fontSize="sm">
                {job.title}
              </Text>
              <Text fontSize="xs" color="muted">
                {job.employer}
              </Text>
              <Text mt={2} fontSize="sm" fontWeight={600} color={hit ? 'good' : 'muted'}>
                {!resolved ? 'Waiting…' : hit ? '📞 Called back' : 'No response'}
              </Text>
            </Box>
          );
        })}
      </SimpleGrid>

      {done && (
        <Box
          ref={(el: HTMLDivElement | null) => el?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
          bg="ink"
          color="paper"
          borderRadius="xl"
          p={{ base: 6, md: 8 }}
          className="rise-in"
        >
          <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }}>
            {callbacks === 1 ? '1 callback' : `${callbacks} callbacks`} from {APPLICATIONS} applications.
          </Heading>
          <Text mt={3} opacity={0.85} fontSize="lg">
            Was that good? You can't tell from one job search. Someone who hears back {callbacks === 1 ? 'once' : `${callbacks} times`}{' '}
            just assumes that's how the job market is. That's why discrimination is so hard to see from the inside: no
            single applicant ever sees the version of themselves that got different treatment.
          </Text>
          <Button mt={6} size="lg" bg="accent" color="white" _hover={{ bg: 'paper', color: 'ink' }} onClick={onReveal}>
            Meet the other versions of you →
          </Button>
        </Box>
      )}
    </Stack>
  );
}

function Counter({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <Box textAlign="right">
      <Text fontSize="xs" color="muted" textTransform="uppercase" letterSpacing="0.06em">
        {label}
      </Text>
      <Text fontFamily="heading" fontSize="3xl" fontWeight={700} color={highlight ? 'good' : 'ink'} lineHeight={1}>
        {value}
      </Text>
    </Box>
  );
}

function Reveal({ you, onRetry }: { you: Profile; onRetry: () => void }) {
  const max = Math.max(...profiles.map((p) => p.rate));
  const deeper = pages.filter((p) => p.path !== '/' && p.path !== '/sources');

  return (
    <Stack gap={{ base: 14, md: 20 }}>
      <Stack gap={5} maxW="3xl" className="rise-in">
        <Text fontSize="sm" fontWeight={600} letterSpacing="0.08em" textTransform="uppercase" color="accent">
          The reveal
        </Text>
        <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} lineHeight={1.1}>
          Four applicants. One résumé.
        </Heading>
        <Text fontSize={{ base: 'lg', md: 'xl' }} color="muted">
          Here's what happened to every version of the applicant. Out of every 100 applications, this is how many
          got a callback:
        </Text>
      </Stack>

      <Stack gap={5} maxW="4xl">
        {profiles.map((p, i) => (
          <Box key={p.id}>
            <Flex justify="space-between" align="baseline" mb={1.5} gap={3}>
              <Text fontWeight={p.id === you.id ? 700 : 500}>
                {profileLabel(p)}
                {p.id === you.id && (
                  <Box as="span" ml={2} fontSize="xs" bg="ink" color="paper" px={2} py={0.5} borderRadius="full">
                    You
                  </Box>
                )}
              </Text>
              <Text fontFamily="heading" fontSize="2xl" fontWeight={700}>
                {p.rate}%
              </Text>
            </Flex>
            <Box h={{ base: '22px', md: '28px' }} bg="line" borderRadius="md" overflow="hidden">
              <Box
                className="grow-x"
                style={{ animationDelay: `${i * 0.15}s` }}
                h="100%"
                w={`${(p.rate / max) * 100}%`}
                bg={p.race === 'Black' ? 'accent' : 'ink'}
                opacity={p.record ? 0.55 : 1}
                borderRadius="md"
              />
            </Box>
            <Text fontSize="sm" color="muted" mt={1}>
              About {expectedCallbacks(p)} of {APPLICATIONS} applications · roughly {Math.round(1000 / p.rate)}{' '}
              applications to land 10 callbacks
            </Text>
          </Box>
        ))}
        <Text fontSize="sm">
          Callback rates by race and criminal record, Milwaukee, 2001 <Cite id="pager2003" />
        </Text>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
        <Takeaway
          n="1"
          title="A felony didn't hurt white applicants as much as being Black did."
          body="A white applicant just out of prison on a drug felony (17%) got called back about as often as a Black applicant with no record at all (14%)."
        />
        <Takeaway
          n="2"
          title="A record hurts everyone, but not equally."
          body="A criminal record cut callbacks in half for white applicants, and by nearly two-thirds for Black applicants, who were already starting from a lower rate."
        />
        <Takeaway
          n="3"
          title="The gap adds up to months."
          body="To get 10 callbacks, a white applicant with no record needs about 30 applications. A Black applicant with a record needs about 200."
        />
      </SimpleGrid>

      <Section2 />

      <Box>
        <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} mb={5}>
          Go deeper
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
          {deeper.map((p) => (
            <RouterLink key={p.path} to={p.path}>
              <Box
                h="100%"
                p={6}
                bg="card"
                border="1px solid"
                borderColor="line"
                borderRadius="xl"
                transition="all 0.15s"
                _hover={{ borderColor: 'accent', transform: 'translateY(-2px)' }}
              >
                <Heading as="h3" fontSize="xl">
                  {p.label} →
                </Heading>
                <Text color="muted" mt={2}>
                  {p.blurb}
                </Text>
              </Box>
            </RouterLink>
          ))}
        </SimpleGrid>
        <Button mt={8} variant="outline" borderColor="ink" onClick={onRetry}>
          ↺ Run the experiment again as someone else
        </Button>
      </Box>
    </Stack>
  );
}

function Takeaway({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
      <Text fontFamily="heading" fontSize="4xl" fontWeight={700} color="accent" lineHeight={1}>
        {n}
      </Text>
      <Heading as="h3" fontSize="lg" mt={3} lineHeight={1.35}>
        {title}
      </Heading>
      <Text mt={2} color="muted">
        {body}
      </Text>
    </Box>
  );
}

/** "This was real" + "is this still happening" + why it matters to the reader. */
function Section2() {
  return (
    <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 10, lg: 14 }}>
      <Prose>
        <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }}>
          This was a real experiment
        </Heading>
        <Text>
          In 2001, sociologist Devah Pager sent pairs of young men to apply in person for about 350 entry-level jobs in
          Milwaukee. The testers were matched on education, work history, and how they presented themselves, and each
          pair took turns playing the applicant with a criminal record. The only real differences employers could see
          were race and that one line on the application <Cite id="pager2003" />.
        </Text>
        <Text>
          This kind of study is called an <strong>audit study</strong>. Because the applicants are identical on paper,
          any difference in how they are treated can only come from the one thing that changed.
        </Text>
      </Prose>
      <Stack gap={6}>
        <Prose>
          <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }}>
            Isn't that ancient history?
          </Heading>
          <Text>
            Not according to newer research. In 2022, economists sent more than 83,000 fake applications to 108 of
            America's largest employers. Applicants with distinctively Black names still heard back less often, and
            some companies were far worse than others <Cite id="kline2022" />. A review of 90 hiring experiments across
            six countries found no overall decline in hiring discrimination over the decades <Cite id="quillian2023" />.
          </Text>
        </Prose>
        <Callout>
          <strong>Why this is your problem too:</strong> if you're a student about to job hunt, you're entering this
          system right now. Someday you'll be on the other side of the table, deciding who gets the call.
        </Callout>
      </Stack>
    </SimpleGrid>
  );
}

export default Home;
