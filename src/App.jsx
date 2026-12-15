import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import NewReport from './pages/NewReport';
import NotFound from './pages/NotFound';
import ReportDetail from './pages/ReportDetail';
import Reports from './pages/Reports';
import Track from './pages/Track';
import Layout from './components/layout/Layout';
import About from './pages/About';

function App() {
  return (
    <Routes>
        <Route element ={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/reports/:id' element={<ReportDetail />} />
          <Route path='/new' element={<NewReport />} />
          <Route path='/reports' element={<Reports />} />
          <Route path='/track' element={<Track />} />
          <Route path='*' element={<NotFound />} />
          <Route path ='about' element ={<About />} />
        </Route>
    </Routes>
  );
}

export default App;