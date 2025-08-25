import React from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';

const WelcomeSection = styled(Box)({ marginBottom: 32 });

// Replace your SummaryCard and IconCircle with:

const SummaryCard = styled(Card)({
  position: 'relative',
  borderRadius: 8,
  height: 96,
  display: 'flex',
  alignItems: 'center',
  paddingLeft: 72,
  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  overflow: 'visible',    // allow the circle to overflow
});

const IconCircle = styled(Box)({
  position: 'absolute',
  top: -24,               // lifts circle halfway above the card
  left: 16,
  width: 48,
  height: 48,
  borderRadius: '50%',
  backgroundColor: '#4fc3f7',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  fontSize: 20,
});



const InfoCard = styled(Card)({
  borderRadius: 8,
  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  padding: 24,
  textAlign: 'center',
});

const InfoIcon = styled(Box)({
  width: 56,
  height: 56,
  borderRadius: '50%',
  backgroundColor: '#4285f4',
  margin: '0 auto 16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  fontSize: 24,
});

export default function DashboardContent() {
  return (
    <Box>
      <WelcomeSection>
        <Typography variant="h4" sx={{ color: '#4fc3f7', mb: 1, fontWeight: 300 }}>
          Welcome Anusha Jamba to
        </Typography>
        <Typography variant="h4" sx={{ color: '#4fc3f7', fontWeight: 'bold' }}>
          TRIAXIS
        </Typography>
      </WelcomeSection>

      <Typography variant="h5" sx={{ mb: 3, fontWeight: 500, color: '#333' }}>
        This month&rsquo;s summary
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { icon: '✓', value: 0, label: 'Task(s) In Progress' },
          { icon: '⏱', value: 80, label: 'Hour(s) Sessions' },
          { icon: '₹', value: 0, label: 'Expenses' },
        ].map((card, i) => (
          <Grid key={i} item xs={12} md={4}>
            <SummaryCard>
              <IconCircle>{card.icon}</IconCircle>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {card.value}
                </Typography>
                <Typography variant="caption">{card.label}</Typography>
              </Box>
            </SummaryCard>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {['My Tasks', 'My Expenses'].map((title, i) => (
          <Grid key={i} item xs={12} md={6}>
            <InfoCard>
              <Typography variant="h6" sx={{ mb: 2 }}>
                {title}
              </Typography>
              <InfoIcon>i</InfoIcon>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                No Data found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No data found
              </Typography>
            </InfoCard>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 500, color: '#333' }}>
            Tasks completion over time
          </Typography>
          <Box sx={{ height: 200, display: 'flex', alignItems: 'flex-end', pl: 3, pb: 2, color: '#ccc' }}>
            {/* Chart placeholder */}
            <Typography variant="h4">1</Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
