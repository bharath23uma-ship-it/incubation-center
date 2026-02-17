import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import theme from './theme';
import Layout from './components/Layout/Layout';
import DashboardOverview from './components/Dashboard/DashboardOverview';
import ProfileLayout from './components/IncubationProfile/ProfileLayout';
import IncubationForm from './components/IncubationProfile/IncubationForm';
import IncubationReview from './components/IncubationProfile/IncubationReview';
import ProgramEffectiveness from './components/ProgramEffectiveness/ProgramEffectiveness';
import SuccessAnalytics from './components/SuccessAnalytics/SuccessAnalytics';
import FullAnalytics from './components/SuccessAnalytics/FullAnalytics';
import MentorNetwork from './components/Mentor/MentorNetwork';
import FundingOverview from './components/FundingTracker/FundingOverview';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardOverview />} />

            {/* Profile Routes */}
            <Route path="/profile" element={<ProfileLayout />}>
              <Route index element={<IncubationForm />} />
              <Route path="review" element={<IncubationReview />} />
            </Route>

            <Route path="/mentor-network" element={<MentorNetwork />} />
            <Route path="/program-effectiveness/*" element={<ProgramEffectiveness />} />
            <Route path="/success-analytics" element={<SuccessAnalytics />} />
            <Route path="/success-analytics/details" element={<FullAnalytics />} />
            <Route path="/funding-tracker" element={<FundingOverview />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
