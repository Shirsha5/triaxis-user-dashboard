import React from 'react';
import { Grid, Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { DonutChart, LineChart } from '../components/Charts';

export default function TimeTrackingDashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Time Tracking</Typography>
      
      {/* Summary cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'This Week', value: '42h' },
          { label: 'Overtime', value: '5h' },
          { label: 'Avg/Day', value: '8.4h' },
        ].map((c,i) => (
          <Grid key={i} item xs={12} sm={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">{c.value}</Typography>
                <Typography color="text.secondary">{c.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Timesheet grid (simplified table) */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Weekly Timesheet</Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                {['Project','Mon','Tue','Wed','Thu','Fri','Total'].map(h => <TableCell key={h}>{h}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {/* map entries */}
              <TableRow>
                <TableCell>Project A</TableCell>
                <TableCell>8</TableCell>
                <TableCell>8</TableCell>
                <TableCell>8</TableCell>
                <TableCell>8</TableCell>
                <TableCell>8</TableCell>
                <TableCell>40</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts and recent entries */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Time Distribution</Typography>
              <DonutChart dataKey="hours" /* ... */ />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Recent Entries</Typography>
              <Table size="small">
                {/* table of recent logs */}
              </Table>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
