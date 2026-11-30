import { useEffect, useState } from 'react';
import { Box, Button, Container, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import Cite from '../components/Cite';
import { Prose } from '../components/Page';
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

type Stage = 'intro' | 'choose' | 'applying' | 'results' | 'reveal';

const TICK_MS = 260;

function Home() {
  const [stage, setStage] = useState<Stage>('intro');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [outcomes, setOutcomes] = useState<boolean[]>([]);
  const [shown, setShown] = useState(0);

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

  const goTo = (next: Stage) => {
    setStage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const choose = (p: Profile) => {
    setProfile(p);
    setOutcomes(drawOutcomes(p));
    setShown(0);
    goTo('applying');
  };

  const callbacks = outcomes.slice(0, shown).filter(Boolean).length;

  return (
    <Container maxW="6xl" px={{ base: 4, md: 6 }} pt={{ base: 8, md: 14 }}>
      {stage === 'intro' && <Intro onStart={() => goTo('choose')} />}

      {stage === 'choose' && <Choose onChoose={choose} />}

      {profile && (stage === 'applying' || stage === 'results') && (
        <Applying
          profile={profile}
          outcomes={outcomes}
          shown={shown}
          callbacks={callbacks}
          done={stage === 'results'}
          onReveal={() => goTo('reveal')}
        />
      )}

      {profile && stage === 'reveal' && <Reveal you={profile} onRetry={() => goTo('choose')} />}
    </Container>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <Stack gap={10} className="rise-in">
      <Stack gap={5} maxW="3xl">
        <Heading as="h1" fontSize={{ base: '4xl', md: '6xl' }} lineHeight={1.05} letterSpacing="-0.02em">
          Same resume.
          <br />
          Different callbacks.
        </Heading>
        <Text fontSize={{ base: 'lg', md: 'xl' }} color="muted">
          Researchers test hiring discrimination by sending out applicants who are identical on paper except for one
          trait. In this version, you are the applicant.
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
          Your resume
        </Text>
        <Heading as="h2" fontSize="2xl" mt={2}>
          Entry-level job seeker, age 23
        </Heading>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={5} mt={5} fontSize="md">
          <ResumeItem label="Education" value="High school diploma" />
          <ResumeItem label="Experience" value="Steady work in restaurants and warehouses" />
        </SimpleGrid>
        <Text mt={6} color="muted" fontSize="sm">
          Next, choose which applicant to be. Each one has this same resume.
        </Text>
        <Button mt={6} size="lg" bg="accent" color="white" _hover={{ bg: 'ink' }} onClick={onStart}>
          Start →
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

function Choose({ onChoose }: { onChoose: (p: Profile) => void }) {
  return (
    <Stack gap={8} className="rise-in">
      <Stack gap={4} maxW="3xl">
        <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} lineHeight={1.1}>
          Choose your applicant.
        </Heading>
        <Text fontSize={{ base: 'lg', md: 'xl' }} color="muted">
          You will apply for {APPLICATIONS} entry-level jobs in Milwaukee. A callback means an interview or a job
          offer.
        </Text>
      </Stack>
      <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4} maxW="3xl">
        {profiles.map((p) => (
          <Box
            as="button"
            key={p.id}
            textAlign="left"
            p={6}
            bg="card"
            border="1.5px solid"
            borderColor="line"
            borderRadius="xl"
            transition="all 0.15s"
            _hover={{ borderColor: 'accent', transform: 'translateY(-2px)' }}
            onClick={() => onChoose(p)}
          >
            <Text fontFamily="heading" fontSize="xl" fontWeight={700}>
              {p.race} applicant
            </Text>
            <Text mt={1} color="muted">
              {p.record ? 'Felony drug conviction, 18 months served' : 'No criminal record'}
            </Text>
            <Text mt={4} fontWeight={600} color="accent">
              Apply to {APPLICATIONS} jobs →
            </Text>
          </Box>
        ))}
      </SimpleGrid>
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
            {profileLabel(profile)}
          </Text>
          <Heading as="h1" fontSize={{ base: '3xl', md: '4xl' }}>
            {done ? 'Done.' : 'Applying…'}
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
                {!resolved ? 'Waiting…' : hit ? 'Called back' : 'No response'}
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
            A single applicant has no way to know whether that is normal. The other applicants had the same resume.
          </Text>
          <Button mt={6} size="lg" bg="accent" color="white" _hover={{ bg: 'paper', color: 'ink' }} onClick={onReveal}>
            See all four applicants →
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
        <Heading as="h1" fontSize={{ base: '3xl', md: '5xl' }} lineHeight={1.1}>
          Four applicants. One resume.
        </Heading>
        <Text fontSize={{ base: 'lg', md: 'xl' }} color="muted">
          Callback rates for each version of the applicant <Cite id="pager2003" />.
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
              About {expectedCallbacks(p)} of {APPLICATIONS} applications
            </Text>
          </Box>
        ))}
      </Stack>

      <Prose>
        <Text>
          A white applicant with a felony was called back about as often as a Black applicant with no record. A record
          cut callbacks by half for white applicants and by nearly two-thirds for Black applicants.
        </Text>
        <Text>
          These rates come from a real study. In 2001, Devah Pager sent matched pairs of testers to apply for
          entry-level jobs in Milwaukee. Within each pair, only the criminal record varied <Cite id="pager2003" />.
        </Text>
        <Text>
          More recent studies find the same pattern. A 2022 study sent over 83,000 fake applications to 108 of the
          largest U.S. employers, and applicants with Black names heard back less often <Cite id="kline2022" />.
        </Text>
        <Text>Anyone applying for jobs right now is applying in this system.</Text>
      </Prose>

      <Box>
        <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} mb={5}>
          Learn more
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
          ← Choose another applicant
        </Button>
      </Box>
    </Stack>
  );
}

export default Home;
