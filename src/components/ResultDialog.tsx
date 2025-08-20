import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  LinearProgress,
  Paper,
  useTheme,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import { Category } from '../types/assessment';

interface ResultDialogProps {
  open: boolean;
  onClose: () => void;
  categories: Category[];
}

const ResultDialog: React.FC<ResultDialogProps> = ({
  open,
  onClose,
  categories,
}) => {
  const theme = useTheme();
  
  // Calculate total score
  const allQuestions = categories.flatMap(cat => cat.questions);
  const totalQuestions = allQuestions.length;
  const answeredYes = allQuestions.filter(q => q.response).length;
  const score = Math.round((answeredYes / totalQuestions) * 100);

  // Get recommendation based on score
  const getRecommendation = () => {
    if (score >= 87) {
      return {
        text: 'Excellent',
        color: theme.palette.success.main,
        icon: <CheckCircleIcon sx={{ fontSize: 40, color: theme.palette.success.main }} />,
        message: 'Your API meets most design, NFR, REST, security, and engineering standards.'
      };
    } else if (score >= 67) {
      return {
        text: 'Good',
        color: theme.palette.info.main,
        icon: <CheckCircleIcon sx={{ fontSize: 40, color: theme.palette.info.main }} />,
        message: 'Your API meets most standards, but some areas need improvement.'
      };
    } else if (score >= 49) {
      return {
        text: 'Fair',
        color: theme.palette.warning.main,
        icon: <WarningIcon sx={{ fontSize: 40, color: theme.palette.warning.main }} />,
        message: 'Your API covers basics but has critical gaps that need to be addressed.'
      };
    } else {
      return {
        text: 'Needs Improvement',
        color: theme.palette.error.main,
        icon: <ErrorIcon sx={{ fontSize: 40, color: theme.palette.error.main }} />,
        message: 'Your API lacks key standards. We recommend prioritizing major improvements.'
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          {recommendation.icon}
          <Typography variant="h5" component="div" sx={{ mt: 2, color: recommendation.color }}>
            {recommendation.text}
          </Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
            {score}%
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {answeredYes} out of {totalQuestions} questions answered with 'Yes'
          </Typography>
          
          <Box sx={{ width: '100%', mb: 4 }}>
            <LinearProgress 
              variant="determinate" 
              value={score} 
              sx={{ 
                height: 10, 
                borderRadius: 5,
                backgroundColor: theme.palette.grey[200],
                '& .MuiLinearProgress-bar': {
                  backgroundColor: recommendation.color,
                  borderRadius: 5,
                },
              }}
            />
          </Box>
          
          <Typography variant="body1" sx={{ mb: 3, maxWidth: '80%', mx: 'auto' }}>
            {recommendation.message}
          </Typography>
        </Box>

        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Category Breakdown:
        </Typography>
        
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
          {categories.map((category) => {
            const catQuestions = category.questions.length;
            const catYes = category.questions.filter(q => q.response).length;
            const catScore = Math.round((catYes / catQuestions) * 100);
            
            return (
              <Paper 
                key={category.id} 
                variant="outlined" 
                sx={{ p: 2, borderRadius: 2 }}
              >
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="subtitle2" fontWeight="medium">
                    {category.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {catScore}%
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={catScore} 
                  sx={{ 
                    height: 8, 
                    borderRadius: 4,
                    backgroundColor: theme.palette.grey[200],
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: catScore >= 70 ? theme.palette.success.main : 
                                      catScore >= 50 ? theme.palette.warning.main : 
                                      theme.palette.error.main,
                    },
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  {catYes} of {catQuestions} criteria met
                </Typography>
              </Paper>
            );
          })}
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button onClick={onClose} color="inherit">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ResultDialog;
