import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ArrayPage from './pages/ArrayPage';
import LinkedListPage from './pages/LinkedListPage';
import StacksPage from './pages/StacksPage';
import QueuesPage from './pages/QueuesPage';
import GraphsPage from './pages/GraphsPage';
import TreesPage from './pages/TreesPage';
import MainLayout from './layout/MainLayout';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/arrays" element={<ArrayPage />} />
          <Route path="/linked-lists" element={<LinkedListPage />} />
          <Route path="/stacks" element={<StacksPage />} />
          <Route path="/queues" element={<QueuesPage />} />
          <Route path="/graphs" element={<GraphsPage />} />
          <Route path="/trees" element={<TreesPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
