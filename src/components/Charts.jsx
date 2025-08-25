// src/components/Charts.jsx

import React from 'react';
import { Box, Typography } from '@mui/material';

/**
 * Placeholder BarChart component.
 * Replace with your preferred chart library (Recharts, Chart.js, etc.)
 */
export function BarChart({ dataKey, data = [], width = '100%', height = 200 }) {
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
        BarChart placeholder ({dataKey})
      </Typography>
    </Box>
  );
}

/**
 * Placeholder PieChart (donut) component.
 */
export function PieChart({ dataKey, data = [], width = '100%', height = 200 }) {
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
        PieChart placeholder ({dataKey})
      </Typography>
    </Box>
  );
}

/**
 * Alias DonutChart to PieChart for semantic imports.
 */
export const DonutChart = PieChart;

/**
 * Placeholder LineChart component.
 */
export function LineChart({ dataKeys = [], data = [], width = '100%', height = 200 }) {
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
        LineChart placeholder ({dataKeys.join(',')})
      </Typography>
    </Box>
  );
}

/**
 * Placeholder HeatMap component.
 */
export function HeatMap({ data = [], width = '100%', height = 200 }) {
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
        HeatMap placeholder
      </Typography>
    </Box>
  );
}

/**
 * Placeholder GeoMap component.
 */
export function GeoMap({ data = [], width = '100%', height = 200 }) {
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
        GeoMap placeholder
      </Typography>
    </Box>
  );
}

/**
 * Placeholder GanttChart component.
 */
export function GanttChart({ data = [], width = '100%', height = 300 }) {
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

export default BarChart;
