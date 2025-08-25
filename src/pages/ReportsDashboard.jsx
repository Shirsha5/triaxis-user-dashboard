import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Button } from '@mui/material';
import { LineChart } from '../components/Charts';

export default function ReportsDashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Reports</Typography>

      {/* Filters */}
      <Box sx={{ mb: 3 }}>
        {/* your DatePicker, Select for project/user */}
      </Box>

      {/* Key metrics */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'Revenue', value: '$48,000' },
          { label: 'Hours Billed', value: '380h' },
          { label: 'Tasks Completed', value: 125 },
          { label: 'Expenses', value: '$9,240' },
        ].map((c,i) => (
          <Grid key={i} item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h5">{c.value}</Typography>
                <Typography color="text.secondary">{c.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Trends chart */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6">Revenue vs Expenses</Typography>
          <LineChart dataKeys={['revenue','expenses']} /* ... */ />
        </CardContent>
      </Card>

      {/* Export buttons */}
      <Box sx={{ textAlign: 'right' }}>
        <Button variant="contained" sx={{ mr: 1 }}>Download CSV</Button>
        <Button variant="outlined">Export PDF</Button>
      </Box>
    </Box>
  );
}
