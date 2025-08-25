import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Home as HomeIcon,
  Dashboard as DashboardIcon,
  CurrencyRupee as BillingIcon,
  AccessTime as TimeIcon,
  Assignment as TasksIcon,
  Assessment as ReportsIcon,
  Receipt as ExpensesIcon,
  ExpandMore as ExpandMoreIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { NavLink } from 'react-router-dom';


const SidebarContainer = styled(Box)({
  width: '100%',
  backgroundColor: '#ffffff',
  borderRight: '1px solid #e0e0e0',
  height: 'calc(100vh - 64px)', // Subtract header height
  paddingTop: '16px',
});

const menuItems = [
  { text: 'Home', icon: <HomeIcon />, active: true },
  { text: 'Dashboard', icon: <DashboardIcon />, hasSubmenu: true },
  { text: 'Billing', icon: <BillingIcon />, hasSubmenu: true },
  { text: 'Time', icon: <TimeIcon /> },
  { text: 'Tasks', icon: <TasksIcon /> },
  { text: 'Reports', icon: <ReportsIcon /> },
  { text: 'Expenses', icon: <ExpensesIcon /> },
];

const Sidebar = () => {
  return (
    <SidebarContainer>
      <List sx={{ padding: '0 16px' }}>
        {menuItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={item.active}
              sx={{
                borderRadius: '8px',
                '&.Mui-selected': {
                  backgroundColor: '#e3f2fd',
                  color: '#1976d2',
                  '& .MuiListItemIcon-root': {
                    color: '#4fc3f7',
                  },
                },
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: item.active ? '#4fc3f7' : '#666',
                  minWidth: 40,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                sx={{ 
                  '& .MuiTypography-root': { 
                    fontSize: 14,
                    fontWeight: item.active ? 500 : 400
                  } 
                }}
              />
              {item.hasSubmenu && (
                <ExpandMoreIcon sx={{ color: '#666', fontSize: 20 }} />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </SidebarContainer>
  );
};

export default Sidebar;
