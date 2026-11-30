import type { ReactNode } from 'react';
import { Box, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Cite from '../components/Cite';
import { Page, Prose, Section } from '../components/Page';
import { ChoiceQuiz } from '../components/Quiz';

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
        After the laws took effect, the racial gap in callbacks widened <Cite id="agan2018" />.
      </>
    ),
  },
  {
    year: '2017',
    title: "California's Fair Chance Act",
    body: (
      <>
        Most employers cannot ask about criminal history until after a conditional job offer <Cite id="romney2017" />.
      </>
    ),
  },
  {
    year: '2018',
    title: 'Employer groups promote second chance hiring',
    body: (
      <>
        SHRM and the Charles Koch Institute make a business case for hiring people with records <Cite id="shrm2018" />.
      </>
    ),
  },
  {
    year: '2021',
    title: "Seattle's law shows little effect",
    body: (
      <>
        The law did not meaningfully improve job outcomes for people with records <Cite id="rose2021" />.
      </>
    ),
  },
  {
    year: '2022',
    title: 'The labor shortage',
    body: (
      <>
        Employers turn to people with records to fill open jobs <Cite id="herring2022" />.
      </>
    ),
  },
  {
    year: '2023',
    title: 'Insurance raises willingness to hire',
    body: (
      <>
        Offering employers crime insurance or a performance review raises willingness to hire people with records from
        39% to over 50% <Cite id="cullen2023" />.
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

      <Section title="How the media covered it">
        <Prose>
          <Text>
            The 2016 study was covered differently depending on the audience. Mother Jones presented it as evidence of
            employer racial bias <Cite id="patterson2016" />. JD Supra, read mostly by lawyers and employers, ran a post
            arguing the laws may hurt the people they are meant to help <Cite id="crotty2016" />.
          </Text>
          <Text>
            Over time, the framing shifted from racial justice to a business case. That framing reaches more people, but
            it leaves race out and only works while employers are short on workers <Cite id="herring2022" />.
          </Text>
        </Prose>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={5} mt={6} maxW="3xl">
          <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
            <Text fontFamily="heading" fontSize="4xl" fontWeight={700} color="accent" lineHeight={1}>
              ~50%
            </Text>
            <Text mt={2}>of survey respondents were willing to work alongside someone with a record.</Text>
          </Box>
          <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={6}>
            <Text fontFamily="heading" fontSize="4xl" fontWeight={700} color="accent" lineHeight={1}>
              33%
            </Text>
            <Text mt={2}>of managers were willing to hire one.</Text>
          </Box>
        </SimpleGrid>
        <Text mt={3} fontSize="sm">
          <Cite id="shrm2018" />
        </Text>
      </Section>

      <Section title="Test yourself">
        <ChoiceQuiz
          question="After Ban the Box laws hid criminal records from employers, what happened to the racial gap in callbacks?"
          options={['It disappeared', 'It stayed the same', 'It grew']}
          correct={2}
          reveal={
            <Text>
              It grew from about 7% to 45%, likely because some employers used race as a stand-in for a record{' '}
              <Cite id="agan2018" />.
            </Text>
          }
        />
      </Section>
    </Page>
  );
}

export default BanTheBox;
