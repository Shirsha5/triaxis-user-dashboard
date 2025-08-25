import React from 'react';
import { Grid, Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody, Box } from '@mui/material';
import { PieChart, BarChart } from '../components/Charts'; // your custom wrappers

export default function BillingDashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Billing Dashboard</Typography>
      
      {/* Overview cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'Total Billed', value: '$12,540' },
          { label: 'Amount Received', value: '$9,200' },
          { label: 'Amount Pending', value: '$3,340' },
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

      {/* Invoice list */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>Invoices</Typography>
          <Table>
            <TableHead>
              <TableRow>
                {['Client','Issued','Due','Amount','Status'].map(h => <TableCell key={h}>{h}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {/* map your invoice data here */}
              <TableRow>
                <TableCell>Acme Corp</TableCell>
                <TableCell>2025-08-01</TableCell>
                <TableCell>2025-08-15</TableCell>
                <TableCell>$1,200</TableCell>
                <TableCell>Pending</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Payment Timeline</Typography>
              <BarChart dataKey="payments" /* ... */ />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Aging Summary</Typography>
              <PieChart dataKey="amount" /* ... */ />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
