import React from 'react';
import { Box, Paper, Typography, LinearProgress } from '@mui/material';

interface Props {
  totalQuestions: number;
  answeredYes: number;
  completedCategories: number;
  totalCategories: number;
}

const OverallProgress: React.FC<Props> = ({ totalQuestions, answeredYes, completedCategories, totalCategories }) => {
  const pct = totalQuestions === 0 ? 0 : Math.round((answeredYes / totalQuestions) * 100);
  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="subtitle1" fontWeight={700} textAlign="center" gutterBottom>
        Overall Progress
      </Typography>
      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 2 }}>
        Complete all categories to get your assessment
      </Typography>

      <Box>
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="body2">Questions Answered</Typography>
          <Typography variant="body2" fontWeight={700}>{answeredYes}/{totalQuestions}</Typography>
        </Box>
        <LinearProgress variant="determinate" value={pct} sx={{ height: 10, borderRadius: 5, mb: 0.5 }} />
        <Box display="flex" justifyContent="space-between">
          <Typography variant="caption" color="text.secondary">{pct}% Complete</Typography>
          <Typography variant="caption" color="text.secondary">{completedCategories}/{totalCategories} Categories Done</Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default OverallProgress;
