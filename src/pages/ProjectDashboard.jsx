import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import GanttChart from '../components/GanttChart.jsx';

export default function ProjectDashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Project Overview</Typography>
      
      {/* Summary cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'On Track', value: 5 },
          { label: 'At Risk', value: 2 },
          { label: 'Overdue', value: 1 },
        ].map((c,i) => (
          <Grid key={i} item xs={12} sm={4}>
            <Card><CardContent><Typography variant="h5">{c.value}</Typography><Typography color="text.secondary">{c.label}</Typography></CardContent></Card>
          </Grid>
        ))}
      </Grid>

      {/* Gantt chart */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6">Timeline</Typography>
          <GanttChart /* ... */ />
        </CardContent>
      </Card>

      {/* Risk log and collaborators */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card><CardContent><Typography variant="h6">Risk Log</Typography>{/* table */}</CardContent></Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card><CardContent><Typography variant="h6">Team</Typography>{/* avatars list */}</CardContent></Card>
        </Grid>
      </Grid>
    </Box>
  );
}
