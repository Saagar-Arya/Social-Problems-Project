import { Box, Flex, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Callout, Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz, GuessQuiz } from '../components/Quiz';
import Stat from '../components/Stat';

function Problem() {
  return (
    <Page
      path="/problem"
      kicker="The problem"
      title="When the best résumé doesn't get the call"
      intro="Hiring is supposed to reward qualifications. Decades of research show it often rewards something else."
    >
      <Section title="What is hiring discrimination?">
        <Prose>
          <Text>
            <strong>Hiring discrimination</strong> happens when equally qualified applicants get different results
            because of who they are (their race, their gender, or their past) instead of what they can do.
          </Text>
          <Text>
            It matters because a job is one of the main ways people earn money and move up in life. A biased decision at
            the hiring stage doesn't stay small. It affects income, savings, housing, and family stability for years
            after.
          </Text>
          <Text>This site focuses on two forms of discrimination that are tightly linked:</Text>
        </Prose>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} mt={6} maxW="4xl">
          <MarkCard
            title="Racial discrimination"
            body="Employers treat Black applicants as less desirable than white applicants with the same qualifications, sometimes on purpose and often without realizing it."
          />
          <MarkCard
            title="Criminal record discrimination"
            body="Employers screen out applicants who have a conviction, regardless of the job, how long ago the conviction was, or how the person has done at work since."
          />
        </SimpleGrid>
        <Box mt={6}>
          <Callout>
            These two overlap. Because of how policing and sentencing work in the U.S., Black Americans are far more likely
            to have a record. That means a penalty for having a record falls hardest on Black job seekers, and employers
            who can't see records may assume Black applicants have one anyway <Cite id={['western2010', 'agan2018']} />.
          </Callout>
        </Box>
      </Section>

      <Section title="How do researchers catch it?">
        <Prose>
          <Text>
            You can't just ask employers whether they discriminate. Almost no one says yes, and many genuinely don't
            realize they do. Instead, sociologists run <strong>audit studies</strong>: they create applicants who are
            identical in every way that should matter, change one thing, and count the callbacks.
          </Text>
        </Prose>
        <AuditDiagram />
        <Prose>
          <Text>
            There are two versions. In an <strong>in-person audit</strong>, trained testers apply face to face, as in
            Pager's Milwaukee study <Cite id="pager2003" />. In a <strong>correspondence study</strong>, researchers
            mail or upload thousands of fake résumés and signal race through names, as in the 83,000-application study of
            large U.S. employers <Cite id="kline2022" />. Either way, if one version consistently hears back less, the
            only explanation left is the trait that changed.
          </Text>
        </Prose>
      </Section>

      <Section title="How big is the problem?">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5}>
          <Stat
            value="34% vs 14%"
            label="Callback rates for white vs. Black applicants with identical résumés and no criminal record."
            cite={<Cite id="pager2003" />}
          />
          <Stat
            value="83,000+"
            label="Fake applications sent to 108 of the largest U.S. companies in a 2022 study. Black-sounding names were contacted less often."
            cite={<Cite id="kline2022" />}
          />
          <Stat
            value="90 studies"
            label="Hiring experiments reviewed across six Western countries, including the U.S. Overall, discrimination showed no decline over time."
            cite={<Cite id="quillian2023" />}
          />
          <Stat
            value="8%"
            label="Share of U.S. adults with a felony conviction in 2010, about 19 million people. Among Black men, it was about one in three."
            cite={<Cite id="shannon2017" />}
          />
          <Stat
            value="27% vs 5%"
            label="Share of Black vs. white men born in the late 1970s who had been to prison by age 34."
            cite={<Cite id="western2010" />}
          />
          <Stat
            value="~1 in 3"
            label="U.S. adults with some kind of criminal record, counting arrests that never led to a conviction."
            cite={<Cite id="politifact2017" />}
          />
        </SimpleGrid>
      </Section>

      <Section title="Test yourself">
        <Stack gap={6}>
          <GuessQuiz
            question="Out of every 100 Black men in the U.S., how many had a felony conviction in 2010?"
            answer={33}
            initial={10}
            reveal={
              <Text>
                About one in three Black adult men had a felony record, compared with about 8% of all adults{' '}
                <Cite id="shannon2017" />. So when an employer refuses to hire anyone with a record, that rule shuts
                out a huge share of Black men, even if the employer never thinks about race.
              </Text>
            }
          />
          <ChoiceQuiz
            question="In the 2022 study of 108 large companies, how was discrimination against Black applicants spread out?"
            options={[
              'Every company discriminated about equally',
              'No company showed meaningful discrimination',
              'Some companies discriminated much more than others',
              'Only small, local businesses discriminated',
            ]}
            correct={2}
            reveal={
              <Text>
                The racial gap varied a lot from company to company, and the researchers could statistically identify
                23 specific companies that discriminated against Black applicants <Cite id="kline2022" />. That matters
                for solutions: if discrimination is concentrated, testing individual employers can find it.
              </Text>
            }
          />
          <ChoiceQuiz
            question="Across decades of hiring experiments in six Western countries, what happened to racial and ethnic hiring discrimination?"
            options={['It fell by more than half', 'It slowly declined', 'It showed no overall change', 'It doubled']}
            correct={2}
            reveal={
              <Text>
                Pooling 90 studies with about 174,000 applications, researchers found a pattern of stability: no net
                decline overall <Cite id="quillian2023" />. Laws against discrimination have existed the whole time.
                Their conclusion is that enforcement, not just rules on paper, is what's missing.
              </Text>
            }
          />
        </Stack>
      </Section>

      <Section title="Why does it happen?">
        <Prose>
          <Text>
            Some of it is outright prejudice. But much of it comes from <strong>shortcuts</strong>. Hiring managers
            sort through piles of applications quickly, and they lean on gut feelings and assumptions about who will be
            reliable. Those assumptions can be <strong>implicit</strong>, meaning employers favor white applicants
            without realizing it.
          </Text>
          <Text>
            Researchers have also found evidence of <strong>statistical discrimination</strong>: when employers
            can't see whether someone has a record, some seem to use race as a stand-in for one. When New Jersey and
            New York City banned questions about criminal records on applications, white applicants at the affected
            employers went from getting about 7% more callbacks than similar Black applicants to about 45% more{' '}
            <Cite id="agan2018" />.
          </Text>
          <Text>
            The assumption behind all of this, that people with records make worse workers, doesn't hold up well
            either. More on that in <strong>What Works</strong>.
          </Text>
        </Prose>
      </Section>
    </Page>
  );
}

function MarkCard({ title, body }: { title: string; body: string }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
      <Text fontFamily="heading" fontSize="xl" fontWeight={700}>
        {title}
      </Text>
      <Text mt={2} color="muted">
        {body}
      </Text>
    </Box>
  );
}

/** Two matched applications that differ in one highlighted line. */
function AuditDiagram() {
  const rows = ['Age 23', 'High school diploma', 'Two years of steady work', 'Same references'];
  return (
    <Flex gap={{ base: 3, md: 6 }} my={8} align="stretch" maxW="3xl" direction={{ base: 'column', sm: 'row' }}>
      {[
        { name: 'Applicant A', diff: 'No criminal record', hit: '📞 Called back' },
        { name: 'Applicant B', diff: 'Felony conviction', hit: 'No response' },
      ].map((a, i) => (
        <Box key={a.name} flex="1" bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={5}>
          <Text fontWeight={700}>{a.name}</Text>
          <Stack gap={1.5} mt={3} fontSize="sm">
            {rows.map((r) => (
              <Text key={r} color="muted">
                ✓ {r}
              </Text>
            ))}
            <Text
              fontWeight={700}
              bg={i === 0 ? 'goodSoft' : 'accentSoft'}
              color={i === 0 ? 'good' : 'accent'}
              px={2}
              py={1}
              borderRadius="md"
            >
              ⟶ {a.diff}
            </Text>
          </Stack>
          <Text mt={4} pt={3} borderTop="1px dashed" borderColor="line" fontWeight={600} color={i === 0 ? 'good' : 'muted'}>
            {a.hit}
          </Text>
        </Box>
      ))}
    </Flex>
  );
}

export default Problem;
