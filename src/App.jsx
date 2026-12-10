import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import NewReport from './pages/NewReport';
import NotFound from './pages/NotFound';
import ReportDetail from './pages/ReportDetail';
import Reports from './pages/Reports';
import Track from './pages/Track';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/reports/:id' element={<ReportDetail />} />
      <Route path='/new' element={<NewReport />} />
      <Route path='/reports' element={<Reports />} />
      <Route path='/track' element={<Track />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  );
}

export default App;