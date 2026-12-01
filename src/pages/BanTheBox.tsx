import type { ReactNode } from 'react';
import { Box, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Page, Prose, Section } from '../components/Page';
import { GuessQuiz } from '../components/Quiz';

const events: { year: string; title: string; body: ReactNode }[] = [
  {
    year: '1998',
    title: 'Hawaii passes the first statewide law',
    body: (
      <>
        Hawaii limits when employers can ask about criminal records <Cite id="avery2021" />.
      </>
    ),
  },
  {
    year: '2001',
    title: 'The Milwaukee audit study',
    body: (
      <>
        Pager finds that a record cuts callbacks by half or more <Cite id="pager2003" />.
      </>
    ),
  },
  {
    year: '2004',
    title: 'All of Us or None launches Ban the Box',
    body: (
      <>
        Formerly incarcerated people and their families campaign against the checkbox asking whether an applicant has
        ever been convicted of a crime <Cite id="lspc" />.
      </>
    ),
  },
  {
    year: '2013',
    title: 'Sandra Johnson is fired',
    body: (
      <>
        After five years as a paratransit driver, Johnson is fired when new owners run a background check. Her record
        and her work had not changed <Cite id="romney2017" />. Seattle passes its own law the same year{' '}
        <Cite id="rose2021" />.
      </>
    ),
  },
  {
    year: '2015',
    title: 'New York City starts testing employers',
    body: (
      <>
        The city sends matched pairs of testers to apply at local employers <Cite id="nyc2015" />.
      </>
    ),
  },
  {
    year: '2016',
    title: 'A study finds the racial gap grew',
    body: (
      <>
        Researchers sent fake applications in New Jersey and New York City before and after both passed Ban the Box
        laws. Once employers could no longer ask about records, white applicants went from getting about 7% more
        callbacks than similar Black applicants to about 45% more. Without the box, some employers seemed to assume
        Black applicants had a record <Cite id="agan2018" />.
      </>
    ),
  },
  {
    year: '2017',
    title: "California's Fair Chance Act",
    body: (
      <>
        Most employers cannot ask about criminal history until after they offer the applicant the job{' '}
        <Cite id="romney2017" />.
      </>
    ),
  },
  {
    year: '2018',
    title: 'Business and policy groups promote second chance hiring',
    body: (
      <>
        A national human resources group and a policy think tank make a business case for hiring people with records{' '}
        <Cite id="shrm2018" />.
      </>
    ),
  },
  {
    year: '2021',
    title: "Seattle's law shows little effect",
    body: (
      <>
        Seattle&rsquo;s 2013 law kept employers from asking about records until after an initial screening, but they
        could still run a background check before hiring. A study tracking about 300,000 people with records in
        Washington State found no clear sign that their employment or earnings improved after the law{' '}
        <Cite id="rose2021" />.
      </>
    ),
  },
];

function BanTheBox() {
  return (
    <Page path="/ban-the-box" kicker="Ban the Box" title="The campaign against the checkbox">
      <Section>
        <Prose>
          <Text>
            The box is the checkbox on job applications asking whether the applicant has ever been convicted of a crime.
            Checking it often ended an application before an employer looked at qualifications <Cite id="lspc" />. The
            campaign to remove it has changed laws in dozens of cities and states <Cite id="avery2021" />, but has been
            less successful at changing how employers hire.
          </Text>
        </Prose>
        <Box mt={8}>
          <GuessQuiz
            question="What percent of U.S. adults had a felony conviction in 2010?"
            answer={8}
            max={50}
            initial={25}
            reveal={
              <Text>
                About 8%, roughly 19 million people <Cite id="shannon2017" />.
              </Text>
            }
          />
        </Box>
      </Section>

      <Section title="Timeline">
        <Box position="relative" pl={{ base: 6, md: 10 }} maxW="3xl">
          <Box position="absolute" left={{ base: '7px', md: '11px' }} top={2} bottom={2} w="2px" bg="line" />
          <Stack gap={7}>
            {events.map((e) => (
              <Box key={e.year + e.title} position="relative">
                <Box
                  position="absolute"
                  left={{ base: '-24px', md: '-36px' }}
                  top="6px"
                  w="16px"
                  h="16px"
                  borderRadius="full"
                  bg="accent"
                  border="3px solid"
                  borderColor="paper"
                />
                <Flex align="baseline" gap={3} wrap="wrap">
                  <Text fontFamily="heading" fontSize="2xl" fontWeight={700}>
                    {e.year}
                  </Text>
                  <Heading as="h3" fontSize="lg">
                    {e.title}
                  </Heading>
                </Flex>
                <Text mt={1} lineHeight={1.7}>
                  {e.body}
                </Text>
              </Box>
            ))}
          </Stack>
        </Box>
      </Section>

      <Section title="Support for second chances">
        <Prose>
          <Text>
            In 2018, a national group for human resources workers surveyed employees and managers about people with
            criminal records. Many said they supported giving them a chance at work, but fewer said they would hire one
            themselves <Cite id="shrm2018" />.
          </Text>
        </Prose>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={5} mt={6} maxW="3xl">
          <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
            <Text fontFamily="heading" fontSize="4xl" fontWeight={700} color="accent" lineHeight={1}>
              ~50%
            </Text>
            <Text mt={2}>of people surveyed would be willing to work alongside someone with a record.</Text>
          </Box>
          <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
            <Text fontFamily="heading" fontSize="4xl" fontWeight={700} color="accent" lineHeight={1}>
              33%
            </Text>
            <Text mt={2}>of managers would be willing to hire someone with a record.</Text>
          </Box>
        </SimpleGrid>
      </Section>

    </Page>
  );
}

export default BanTheBox;
