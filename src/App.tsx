import { Container } from '@chakra-ui/react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <Container maxW="5xl" py={{ base: 6, md: 10 }}>
      <Routes>
        <Route path="*" element={<Home />} />
      </Routes>
    </Container>
  );
}

export default App;
