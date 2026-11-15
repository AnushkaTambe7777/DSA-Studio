import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ArrayPage from './pages/ArrayPage';
import LinkedListPage from './pages/LinkedListPage';
import MainLayout from './layout/MainLayout';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/arrays" element={<ArrayPage />} />
          <Route path="/linked-lists" element={<LinkedListPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
