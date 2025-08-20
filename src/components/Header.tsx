import React from 'react';
import { Box, Typography } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';

const Header: React.FC = () => {
  return (
    <Box textAlign="center" py={2}>
      <Box display="inline-flex" alignItems="center" gap={1.5}>
        <ApiIcon color="primary" sx={{ fontSize: 36 }} />
        <Typography variant="h4" fontWeight={700}>
          API Design Review
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" mt={0.5}>
        Evaluate your API's design maturity across key domains
      </Typography>
    </Box>
  );
};

export default Header;
