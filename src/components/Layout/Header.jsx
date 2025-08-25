import React from 'react';
import { Box, Typography, Avatar, Button, IconButton } from '@mui/material';
import { Menu as MenuIcon, ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const HeaderContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 24px',
  backgroundColor: '#fff',
  borderBottom: '1px solid #e0e0e0',
  height: '64px',
});

const LeftSection = styled(Box)({ display: 'flex', alignItems: 'center', gap: 16 });
const LogoSection = styled(Box)({ display: 'flex', alignItems: 'center', gap: 8 });
const RightSection = styled(Box)({ display: 'flex', alignItems: 'center', gap: 16 });
const LiveSessionButton = styled(Button)({
  textTransform: 'none',
  color: '#4fc3f7',
  border: '1px solid #4fc3f7',
  borderRadius: 20,
  padding: '6px 16px',
  fontSize: 14,
  '&:hover': { backgroundColor: 'rgba(79,195,247,0.04)' },
});
const UserInfo = styled(Box)({ display: 'flex', alignItems: 'center', gap: 8 });

const Header = () => (
  <HeaderContainer>
    <LeftSection>
      <IconButton size="small"><MenuIcon /></IconButton>
      <LogoSection>
        <Box sx={{ color: '#4fc3f7', fontSize: 20 }}>🔷</Box>
        <Typography variant="h6" sx={{ color: '#4fc3f7', fontWeight: 'bold' }}>
          TRIAXIS
        </Typography>
      </LogoSection>
    </LeftSection>

    <RightSection>
      <LiveSessionButton endIcon={<ExpandMoreIcon />}>Live Session</LiveSessionButton>
      <UserInfo>
        <Avatar sx={{ width: 32, height: 32, bgcolor: '#666', fontSize: 14 }}>AJ</Avatar>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: 14 }}>
            Anusha Jamba
          </Typography>
          <Typography variant="caption" sx={{ color: '#666', fontSize: 12 }}>
            anusha.jamba@legalogic.com
          </Typography>
        </Box>
        <ExpandMoreIcon sx={{ color: '#666', fontSize: 20 }} />
      </UserInfo>
    </RightSection>
  </HeaderContainer>
);

export default Header;
