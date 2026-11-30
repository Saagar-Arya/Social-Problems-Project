import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Problem from './pages/Problem';
import BanTheBox from './pages/BanTheBox';
import Ripple from './pages/Ripple';
import WhatWorks from './pages/WhatWorks';
import Sources from './pages/Sources';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/problem" element={<Problem />} />
        <Route path="/ban-the-box" element={<BanTheBox />} />
        <Route path="/ripple-effect" element={<Ripple />} />
        <Route path="/what-works" element={<WhatWorks />} />
        <Route path="/sources" element={<Sources />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
