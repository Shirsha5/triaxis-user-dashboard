// src/pages/HomePage.jsx
import React from 'react';
import DashboardContent from '../components/Dashboard/DashboardContent';
import CalendarWidget from '../components/Calendar/CalendarWidget';
import BillingDashboard from '../pages/BillingDashboard';
import AnalyticsDashboard from '../pages/AnalyticsDashboard';  
import ExpensesDashboard from '../pages/ExpensesDashboard';
import ProjectDashboard from '../pages/ProjectDashboard';
import ReportsDashboard from '../pages/ReportsDashboard';  
import TasksDashboard from '../pages/TasksDashboard';
import TimeTrackingDashboard from '../pages/TimeTrackingDashboard';
import { Grid, Box, Typography, Divider } from '@mui/material';

export default function HomePage() {
  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <DashboardContent />
        </Grid>
        <Grid item xs={12} md={4}>
          <CalendarWidget />
        </Grid>
      </Grid>

      {/* Additional dashboards under main overview */}
      <Box sx={{ mt: 6 }}>
        <Divider sx={{ mb: 4 }} />
        
        <Typography variant="h5" gutterBottom>
          Other Dashboards
        </Typography>

        <Box sx={{ mb: 4 }}>
          <BillingDashboard />
        </Box>

        <Box sx={{ mb: 4 }}>
          <AnalyticsDashboard />
        </Box>

        <Box sx={{ mb: 4 }}>
          <ExpensesDashboard />
        </Box>

         <Box sx={{ mb: 4 }}>
          <ProjectDashboard />
        </Box>
        <Box sx={{ mb: 4 }}>
          <ReportsDashboard />
        </Box>
        <Box sx={{ mb: 4 }}>
          <TasksDashboard />
        </Box>
        <Box sx={{ mb: 4 }}>
          <TimeTrackingDashboard />
        </Box>

        {/* You can add more dashboards similarly */}
      </Box>
    </Box>
  );
}