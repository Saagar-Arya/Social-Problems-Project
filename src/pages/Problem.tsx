import { SimpleGrid, Text } from '@chakra-ui/react';
import AuditComparison from '../components/AuditComparison';
import Cite from '../components/Cite';
import { Page, Prose, Section } from '../components/Page';
import { GuessQuiz } from '../components/Quiz';
import Stat from '../components/Stat';

function Problem() {
  return (
    <Page path="/" kicker="The problem" title="Hiring discrimination">
      <Section title="What it is">
        <Prose>
          <Text>
            Hiring discrimination happens when applicants with the same qualifications get different results because
            of race, gender, or other traits rather than merit. Getting a job is one of the main ways people move up
            economically, so bias at this stage compounds into wider inequality.
          </Text>
          <Text>
            This site focuses on discrimination against Black applicants and against people with criminal records. The
            two overlap. Black Americans are far more likely to have a record, so a penalty for having one falls hardest
            on Black job seekers <Cite id="western2010" />.
          </Text>
        </Prose>
      </Section>

      <Section title="How researchers measure it">
        <Prose>
          <Text>
            Employers rarely admit to discrimination, so researchers send out fake applicants who are identical except
            for one or two traits, then count how many employers respond to each.
          </Text>
          <Text>
            In one well-known study, Devah Pager sent pairs of young men to apply for entry-level jobs in Milwaukee. The
            four applicants below have the same resume. Only their race and whether they have a criminal record differ{' '}
            <Cite id="pager2003" />.
          </Text>
        </Prose>
        <AuditComparison />
        <Prose>
          <Text>
            More recent studies find the same pattern. A 2022 study sent over 83,000 fake applications to 108 of the
            largest U.S. employers, and applicants with Black names heard back less often <Cite id="kline2022" />.
          </Text>
        </Prose>
      </Section>

      <Section title="How big it is">
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} maxW="4xl">
          <Stat
            value="34% vs 14%"
            label="Callback rates for white and Black applicants with the same resume and no record."
            cite={<Cite id="pager2003" />}
          />
          <Stat
            value="90 studies"
            label="Hiring experiments across six countries. Together they show no overall decline in discrimination over time."
            cite={<Cite id="quillian2023" />}
          />
          <Stat
            value="8%"
            label="Share of U.S. adults with a felony conviction in 2010, about 19 million people."
            cite={<Cite id="shannon2017" />}
          />
          <Stat
            value="27% vs 5%"
            label="Share of Black and white men born in the late 1970s who had been to prison by age 34."
            cite={<Cite id="western2010" />}
          />
        </SimpleGrid>
      </Section>

      <Section title="Test yourself">
        <GuessQuiz
          question="What percent of Black men in the U.S. had a felony conviction in 2010?"
          answer={33}
          initial={10}
          reveal={
            <Text>
              About one in three, compared with 8% of all adults <Cite id="shannon2017" />. An employer that screens out
              everyone with a record screens out a large share of Black men, even without considering race.
            </Text>
          }
        />
      </Section>

      <Section title="Why it happens">
        <Prose>
          <Text>
            Some of the bias is explicit. Some is likely implicit, with employers favoring white applicants without
            realizing it.
          </Text>
          <Text>
            Employers also use race as a stand-in for a record. When New Jersey and New York City barred employers from
            asking about records on applications, the racial gap in callbacks grew. White applicants went from getting
            about 7% more callbacks than similar Black applicants to about 45% more <Cite id="agan2018" />.
          </Text>
        </Prose>
      </Section>
    </Page>
  );
}

export default Problem;
