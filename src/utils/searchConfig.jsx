import React from 'react';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import AssessmentIcon from '@mui/icons-material/Assessment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SchoolIcon from '@mui/icons-material/School';
import DescriptionIcon from '@mui/icons-material/Description';
import FeedbackIcon from '@mui/icons-material/Feedback';
import BarChartIcon from '@mui/icons-material/BarChart';

export const searchOptions = [
    { label: 'Dashboard Overview', keywords: 'dashboard main home', route: '/dashboard', icon: <DashboardIcon /> },
    { label: 'My Profile', keywords: 'profile user account settings', route: '/profile', icon: <PersonIcon /> },
    { label: 'Mentor Network', keywords: 'mentors experts advisors network', route: '/mentor-network', icon: <PeopleIcon /> },
    { label: 'Active Mentors', keywords: 'active mentors currently mentoring', route: '/mentor-network', icon: <PeopleIcon /> },

    // Program Effectiveness Sub-pages
    { label: 'Program Overview', keywords: 'program effectiveness overview stats', route: '/program-effectiveness/overview', icon: <AssessmentIcon /> },
    { label: 'Startup Progress', keywords: 'startup progress stages milestones', route: '/program-effectiveness/startup-progress', icon: <TrendingUpIcon /> },
    { label: 'Mentor Engagement', keywords: 'mentor engagement sessions feedback', route: '/program-effectiveness/mentor-engagement', icon: <PeopleIcon /> },
    { label: 'Training Impact', keywords: 'training workshops learning impact', route: '/program-effectiveness/training-impact', icon: <SchoolIcon /> },
    { label: 'Funding Outcomes', keywords: 'funding outcomes roi investment', route: '/program-effectiveness/funding-outcomes', icon: <MonetizationOnIcon /> },
    { label: 'Success Metrics', keywords: 'success metrics kpi performance', route: '/program-effectiveness/success-metrics', icon: <BarChartIcon /> },
    { label: 'Feedback & Ratings', keywords: 'feedback ratings reviews satisfaction', route: '/program-effectiveness/feedback-ratings', icon: <FeedbackIcon /> },
    { label: 'Reports', keywords: 'reports downloads analytics docs', route: '/program-effectiveness/reports', icon: <DescriptionIcon /> },

    // Funding Tracker
    { label: 'Funding Tracker', keywords: 'funding finance investment tracker raised', route: '/funding-tracker', icon: <MonetizationOnIcon /> },

    // Success Analytics
    { label: 'Success Analytics', keywords: 'success analytics charts trends', route: '/success-analytics', icon: <TrendingUpIcon /> },
    { label: 'Full Analytics Details', keywords: 'analytics details deep dive', route: '/success-analytics/details', icon: <TrendingUpIcon /> },
];
