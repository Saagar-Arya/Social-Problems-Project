import { useEffect, type ReactNode } from 'react';
import { Box, Container, Flex, Heading, Link, Text } from '@chakra-ui/react';
import { NavLink, Link as RouterLink, useLocation } from 'react-router-dom';
import { pages } from '../data/pages';

/** Site chrome: masthead, tab bar, and footer. Scrolls to top on tab change. */
function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // On narrow screens the tab bar scrolls sideways; keep the current tab visible.
    document.querySelector('header nav a.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [pathname]);

  return (
    <Flex direction="column" minH="100vh">
      <Box as="header" borderBottom="1px solid" borderColor="line" bg="paper" position="sticky" top={0} zIndex={10}>
        <Container maxW="6xl" px={{ base: 4, md: 6 }}>
          <Flex align="center" justify="space-between" pt={4} pb={2} gap={4}>
            <RouterLink to="/">
              <Heading as="span" size="xl" letterSpacing="-0.01em">
                Checked{' '}
                <Box as="span" color="accent">
                  Out
                </Box>
              </Heading>
            </RouterLink>
            <Text fontSize="xs" color="muted" textAlign="right" display={{ base: 'none', sm: 'block' }}>
              Hiring discrimination &amp; criminal records
            </Text>
          </Flex>
          {/* Tabs scroll sideways on narrow screens rather than wrapping. */}
          <Flex as="nav" gap={1} overflowX="auto" mx={-2} pb={0} css={{ scrollbarWidth: 'none' }}>
            {pages.map((p) => (
              <NavLink key={p.path} to={p.path} end={p.path === '/'} style={{ flexShrink: 0 }}>
                {({ isActive }) => (
                  <Box
                    px={3}
                    py={2.5}
                    fontSize="sm"
                    fontWeight={isActive ? 600 : 500}
                    color={isActive ? 'ink' : 'muted'}
                    borderBottom="2px solid"
                    borderColor={isActive ? 'accent' : 'transparent'}
                    _hover={{ color: 'ink' }}
                    whiteSpace="nowrap"
                  >
                    {p.label}
                  </Box>
                )}
              </NavLink>
            ))}
          </Flex>
        </Container>
      </Box>

      <Box as="main" flex="1">
        {children}
      </Box>

      <Box as="footer" borderTop="1px solid" borderColor="line" mt={16} py={8}>
        <Container maxW="6xl" px={{ base: 4, md: 6 }}>
          <Text fontSize="sm" color="muted">
            Made by Saagar Arya for SOCIOL 210: Contemporary Social Problems, Duke University, Fall 2026. Every
            number on this site links to its source on the{' '}
            <Link asChild color="accent">
              <RouterLink to="/sources">Sources</RouterLink>
            </Link>{' '}
            page.
          </Text>
        </Container>
      </Box>
    </Flex>
  );
}

export default Layout;
