import type { ReactNode } from 'react';
import { Box, Text } from '@chakra-ui/react';

/** Big-number card: the figure, what it means in one line, and its citation. */
function Stat({ value, label, cite }: { value: string; label: ReactNode; cite: ReactNode }) {
  return (
    <Box bg="card" border="1px solid" borderColor="line" borderRadius="xl" p={{ base: 5, md: 6 }}>
      <Text fontFamily="heading" fontSize={{ base: '4xl', md: '5xl' }} fontWeight={700} color="accent" lineHeight={1}>
        {value}
      </Text>
      <Text mt={3} lineHeight={1.6}>
        {label}
      </Text>
      <Text mt={2} fontSize="sm">
        {cite}
      </Text>
    </Box>
  );
}

export default Stat;
