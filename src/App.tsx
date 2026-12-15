import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { DeskManagement } from './components/interactive/DeskManagement';
import { DeskQRCard } from './components/interactive/DeskQRCard';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/desks" replace />} />
          <Route path="/desks" element={<DeskManagement />} />
          <Route path="/qr-card" element={<DeskQRCard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
