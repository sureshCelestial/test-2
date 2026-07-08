import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from '@mui/material';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import HabitForm from './pages/HabitForm';
import HabitDetails from './pages/HabitDetails';

function App() {
  return (
    <Router>
      <Layout>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/habits/new" element={<HabitForm />} />
            <Route path="/habits/:id" element={<HabitDetails />} />
            <Route path="/habits/:id/edit" element={<HabitForm />} />
          </Routes>
        </Container>
      </Layout>
    </Router>
  );
}

export default App;
