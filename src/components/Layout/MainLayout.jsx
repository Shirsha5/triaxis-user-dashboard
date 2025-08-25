import React from 'react';
import { Box, CssBaseline } from '@mui/material';
import Header from './Header';
import Sidebar from '../Sidebar/Sidebar';
import { styled } from '@mui/material/styles';

const MainContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  backgroundColor: '#f8f9fa',
});

const ContentWrapper = styled(Box)({
  display: 'flex',
  flexGrow: 1,
});

const SidebarArea = styled(Box)({
  width: 280,
  flexShrink: 0,
  position: 'relative',
});

const ContentArea = styled(Box)({
  flexGrow: 1,
  padding: 24,
});

const MainLayout = ({ children }) => (
  <>
    <CssBaseline />
    <MainContainer>
      <Header />
      <ContentWrapper>
        <SidebarArea><Sidebar /></SidebarArea>
        <ContentArea>{children}</ContentArea>
      </ContentWrapper>
    </MainContainer>
  </>
);

export default MainLayout;
