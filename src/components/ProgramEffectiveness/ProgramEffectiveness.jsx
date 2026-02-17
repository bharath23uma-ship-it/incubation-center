import React from 'react';
import { Box } from '@mui/material';
import { Routes, Route, Navigate } from 'react-router-dom';
import Overview from './Overview';
import StartupProgress from './StartupProgress';
import MentorEngagement from './MentorEngagement';
import TrainingImpact from './TrainingImpact';
import FundingOutcomes from './FundingOutcomes';
import SuccessMetrics from './SuccessMetrics';
import FeedbackRatings from './FeedbackRatings';
import Reports from './Reports';

const ProgramEffectiveness = () => {
    return (
        <Box>
            <Routes>
                <Route path="/" element={<Navigate to="overview" replace />} />
                <Route path="overview" element={<Overview />} />
                <Route path="startup-progress" element={<StartupProgress />} />
                <Route path="mentor-engagement" element={<MentorEngagement />} />
                <Route path="training-impact" element={<TrainingImpact />} />
                <Route path="funding-outcomes" element={<FundingOutcomes />} />
                <Route path="success-metrics" element={<SuccessMetrics />} />
                <Route path="feedback-ratings" element={<FeedbackRatings />} />
                <Route path="reports" element={<Reports />} />
            </Routes>
        </Box>
    );
};

export default ProgramEffectiveness;
