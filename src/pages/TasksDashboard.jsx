import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";

import { BarChart } from '../components/Charts';

export default function TasksDashboard() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Tasks</Typography>
      
      {/* Status cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'Open', count: 12 },
          { label: 'In Progress', count: 8 },
          { label: 'Completed', count: 45 },
          { label: 'Overdue', count: 3 },
        ].map((c,i) => (
          <Grid key={i} item xs={12} sm={3}>
            <Card>
              <CardContent>
                <Typography variant="h5">{c.count}</Typography>
                <Typography color="text.secondary">{c.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Kanban board */}
      <DragDropContext onDragEnd={() => {}}>
        <Grid container spacing={2}>
          {['Open','In Progress','Completed','Overdue'].map((status, colIdx) => (
            <Grid key={status} item xs={12} md={3}>
              <Typography variant="h6" gutterBottom>{status}</Typography>
              <Droppable droppableId={status}>
                {(provided) => (
                  <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ minHeight: 200, p: 1, backgroundColor: '#f8f9fa' }}>
                    {/* map tasks */}
                    <Draggable draggableId="task-1" index={0}>
                      {(prov) => (
                        <Card ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps} sx={{ mb: 1 }}>
                          <CardContent>Task title</CardContent>
                        </Card>
                      )}
                    </Draggable>
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </Grid>
          ))}
        </Grid>
      </DragDropContext>

      {/* Team workload chart and deadlines */}
      <Grid container spacing={2} sx={{ mt: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Team Workload</Typography>
              <BarChart dataKey="tasks" /* ... */ />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Upcoming Deadlines</Typography>
              {/* list of tasks due soon */}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
