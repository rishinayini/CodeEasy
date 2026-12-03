import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import DetailPage from './pages/DetailPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/problems" element={<MainPage />} />
        <Route path="/problems/:problemId" element={<DetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/problems" replace />} />
    </Routes>
  );
}
