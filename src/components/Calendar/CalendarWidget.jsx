import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Button
} from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const CalendarContainer = styled(Card)({
  borderRadius: 8,
  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  width: '100%',
  marginTop: 0,
  marginLeft: 200,
});

const CalendarHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 16,
});

const TodayButton = styled(Button)({
  backgroundColor: '#6c757d',
  color: '#fff',
  textTransform: 'none',
  fontSize: 12,
  padding: '4px 8px',
  minHeight: 'auto',
  borderRadius: 4,
  '&:hover': { backgroundColor: '#5a6268' },
});

const CalendarGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, 1fr)',
  gap: 4,
  marginBottom: 16,
});

const DayHeader = styled(Typography)({
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: 12,
  color: '#666',
  padding: '8px 4px',
});

const DayButton = styled(Box)(({ isToday, isCurrentMonth }) => ({
  width: 32,
  height: 32,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  borderRadius: 4,
  backgroundColor: isToday ? '#4fc3f7' : 'transparent',
  color: isToday ? '#fff' : isCurrentMonth ? '#333' : '#ccc',
  fontWeight: isToday ? 700 : 400,
  '&:hover': { backgroundColor: isToday ? '#4fc3f7' : '#f5f5f5' },
}));

export default function CalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const today = new Date();

  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];
  const daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const prevLastDay = new Date(year, month, 0);

    const days = [];
    for (let i = firstDay.getDay() - 1; i >= 0; i--) {
      days.push({ day: prevLastDay.getDate() - i, isCurrentMonth: false });
    }
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push({ day: d, isCurrentMonth: true });
    }
    while (days.length < 42) {
      days.push({ day: days.length - lastDay.getDate() + 1, isCurrentMonth: false });
    }
    return days;
  };

  const navigateMonth = (dir) => {
    setCurrentDate((prev) => {
      const nxt = new Date(prev);
      nxt.setMonth(nxt.getMonth() + dir);
      return nxt;
    });
  };

  const days = getDaysInMonth(currentDate);

  return (
    <CalendarContainer>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Calendar</Typography>
        <CalendarHeader>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <TodayButton size="small">today</TodayButton>
            <IconButton size="small" onClick={() => navigateMonth(-1)}>
              <ChevronLeft sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" onClick={() => navigateMonth(1)}>
              <ChevronRight sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </CalendarHeader>

        <CalendarGrid>
          {daysOfWeek.map((d) => <DayHeader key={d}>{d}</DayHeader>)}
          {days.map((obj, idx) => {
            const isToday = obj.isCurrentMonth &&
              obj.day === today.getDate() &&
              currentDate.getMonth() === today.getMonth() &&
              currentDate.getFullYear() === today.getFullYear();
            return (
              <DayButton
                key={idx}
                isToday={isToday}
                isCurrentMonth={obj.isCurrentMonth}
              >
                {obj.day}
              </DayButton>
            );
          })}
        </CalendarGrid>

        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e0e0e0' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, fontSize: 14 }}>
            Activity
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13 }}>
            No Activities Found
          </Typography>
        </Box>
      </CardContent>
    </CalendarContainer>
  );
}
