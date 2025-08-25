// src/components/GanttChart.jsx
import { Box, Typography } from '@mui/material';

/**
 * Placeholder GanttChart component.
 * Replace with a real Gantt chart library (e.g., react-gantt-chart) when ready.
 */
export default function GanttChart({ data = [], width = '100%', height = 300 }) {
  return (
    <Box
      sx={{
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f5f5f5',
        borderRadius: 1,
      }}
    >
      <Typography color="text.secondary">
        GanttChart placeholder
      </Typography>
    </Box>
  );
}
