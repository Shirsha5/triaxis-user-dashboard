import React from 'react';
import { Grid, Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody, Box } from '@mui/material';
import { PieChart } from '../components/Charts';

export default function ExpensesDashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Expenses</Typography>

      {/* Summary */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'Total Expenses', value: '$9,240' },
          { label: 'Reimbursed', value: '$4,200' },
          { label: 'Pending Claims', value: '$1,120' },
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

      {/* Expenses table */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Expense List</Typography>
          <Table>
            <TableHead>
              <TableRow>
                {['Date','Category','Description','Amount','Status'].map(h => <TableCell key={h}>{h}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {/* map your data */}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Category breakdown */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">By Category</Typography>
              <PieChart dataKey="amount" /* ... */ />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Receipts</Typography>
              {/* grid of images */}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
