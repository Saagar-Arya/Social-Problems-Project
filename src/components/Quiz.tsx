import { useId, useState, type ReactNode } from 'react';
import { Box, Button, Flex, Stack, Text } from '@chakra-ui/react';

const card = {
  bg: 'card',
  border: '1px solid',
  borderColor: 'line',
  borderRadius: 'xl',
  p: { base: 5, md: 7 },
  maxW: '3xl',
};

function QuizLabel() {
  return (
    <Text fontSize="xs" fontWeight={700} letterSpacing="0.1em" textTransform="uppercase" color="accent">
      Quick quiz
    </Text>
  );
}

/**
 * Guess-the-number quiz: the reader commits to a guess on a slider before the
 * real figure is shown, so the gap between expectation and reality registers.
 */
export function GuessQuiz({
  question,
  answer,
  min = 0,
  max = 100,
  step = 1,
  unit = '%',
  initial,
  reveal,
}: {
  question: ReactNode;
  answer: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  initial?: number;
  /** Explanation shown after the guess, including its citation. */
  reveal: ReactNode;
}) {
  const [guess, setGuess] = useState(initial ?? Math.round((min + max) / 2));
  const [locked, setLocked] = useState(false);
  const inputId = useId();
  const diff = Math.abs(guess - answer);
  const close = diff <= (max - min) * 0.05;

  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  return (
    <Box {...card}>
      <Stack gap={4}>
        <QuizLabel />
        <Text asChild fontFamily="heading" fontSize={{ base: 'xl', md: '2xl' }} lineHeight={1.3}>
          <label htmlFor={inputId}>{question}</label>
        </Text>

        <Box>
          <Flex justify="space-between" align="baseline" mb={2}>
            <Text fontSize="sm" color="muted">
              Your guess
            </Text>
            <Text fontSize="3xl" fontWeight={700} fontFamily="heading">
              {guess}
              {unit}
            </Text>
          </Flex>
          <input
            id={inputId}
            type="range"
            min={min}
            max={max}
            step={step}
            value={guess}
            disabled={locked}
            onChange={(e) => setGuess(Number(e.target.value))}
          />
          {locked && (
            // Marker track showing guess vs. real answer on the same scale.
            <Box position="relative" h="34px" mt={2} className="rise-in">
              <Box position="absolute" top="14px" left={0} right={0} h="2px" bg="line" />
              {/* Labels collide when the guess is near the answer, so merge them. */}
              {Math.abs(pct(guess) - pct(answer)) < 14 ? (
                <Marker left={pct(answer)} label={`You and actual: ${answer}${unit}`} color="accent" />
              ) : (
                <>
                  <Marker left={pct(guess)} label="You" color="muted" />
                  <Marker left={pct(answer)} label={`Actual: ${answer}${unit}`} color="accent" />
                </>
              )}
            </Box>
          )}
        </Box>

        {!locked ? (
          <Button alignSelf="flex-start" bg="ink" color="paper" _hover={{ bg: 'accent' }} onClick={() => setLocked(true)}>
            Lock in my guess
          </Button>
        ) : (
          <Stack gap={3} className="rise-in">
            <Text fontWeight={600} color={close ? 'good' : 'accent'}>
              {close
                ? `Close! The real number is ${answer}${unit}.`
                : `The real number is ${answer}${unit}. You were off by ${diff}${unit === '%' ? ' points' : unit}.`}
            </Text>
            <Box color="ink" lineHeight={1.7}>
              {reveal}
            </Box>
          </Stack>
        )}
      </Stack>
    </Box>
  );
}

function Marker({ left, label, color }: { left: number; label: string; color: string }) {
  // Keep labels inside the track near the edges.
  const align = left < 15 ? 'translateX(0)' : left > 85 ? 'translateX(-100%)' : 'translateX(-50%)';
  return (
    <Box position="absolute" left={`${left}%`} top={0} style={{ transform: align }}>
      <Box w="10px" h="10px" borderRadius="full" bg={color} mx="auto" mt="10px" />
      <Text fontSize="xs" fontWeight={600} color={color} whiteSpace="nowrap" mt={0.5}>
        {label}
      </Text>
    </Box>
  );
}

/** Multiple-choice quiz with a single correct answer and an explanation. */
export function ChoiceQuiz({
  question,
  options,
  correct,
  reveal,
}: {
  question: ReactNode;
  options: string[];
  correct: number;
  reveal: ReactNode;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;

  return (
    <Box {...card}>
      <Stack gap={4}>
        <QuizLabel />
        <Text fontFamily="heading" fontSize={{ base: 'xl', md: '2xl' }} lineHeight={1.3}>
          {question}
        </Text>
        <Stack gap={2}>
          {options.map((opt, i) => {
            const isCorrect = i === correct;
            const isPicked = i === picked;
            let border = 'line';
            let bg = 'paper';
            if (answered && isCorrect) {
              border = 'good';
              bg = 'goodSoft';
            } else if (answered && isPicked) {
              border = 'accent';
              bg = 'accentSoft';
            }
            return (
              <Box
                as="button"
                key={opt}
                textAlign="left"
                px={4}
                py={3}
                borderRadius="lg"
                border="1.5px solid"
                borderColor={border}
                bg={bg}
                cursor={answered ? 'default' : 'pointer'}
                _hover={answered ? undefined : { borderColor: 'ink' }}
                onClick={() => !answered && setPicked(i)}
                aria-disabled={answered}
              >
                <Flex justify="space-between" gap={3}>
                  <Text>{opt}</Text>
                  {answered && isCorrect && <Text color="good" fontWeight={700}>✓</Text>}
                  {answered && isPicked && !isCorrect && <Text color="accent" fontWeight={700}>✕</Text>}
                </Flex>
              </Box>
            );
          })}
        </Stack>
        {answered && (
          <Stack gap={2} className="rise-in">
            <Text fontWeight={600} color={picked === correct ? 'good' : 'accent'}>
              {picked === correct ? 'Correct.' : 'Not quite.'}
            </Text>
            <Box lineHeight={1.7}>{reveal}</Box>
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
