import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress, Avatar, IconButton, Divider } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import HttpIcon from '@mui/icons-material/Http';
import SecurityIcon from '@mui/icons-material/Security';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Category } from '../types/assessment';

interface CategoryCardProps {
  category: Category;
  onStart: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onStart }) => {
  const answeredQuestions = category.questions.filter(q => q.answered).length;
  const totalQuestions = category.questions.length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const renderIcon = (id: string) => {
    switch (id) {
      case 'architecture':
        return <ArchitectureIcon />;
      case 'rest':
        return <HttpIcon />;
      case 'security':
        return <SecurityIcon />;
      case 'engineering':
        return <BuildCircleIcon />;
      default:
        return <MoreHorizIcon />;
    }
  };

  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 3,
        },
      }}
      onClick={onStart}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onStart(); } }}
    >
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
          <Avatar sx={{ bgcolor: 'grey.100', color: 'text.primary' }}>
            {renderIcon(category.id)}
          </Avatar>
          <IconButton size="small" aria-label="open">
            <ChevronRightIcon />
          </IconButton>
        </Box>

        <Typography variant="subtitle1" component="h3" fontWeight={700} gutterBottom noWrap>
          {category.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {totalQuestions} questions
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Box mt="auto">
          <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
            Progress
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{ height: 8, borderRadius: 4, mb: 1.5 }}
          />
          <Box display="flex" justifyContent="flex-end">
            <Typography variant="caption" color="text.secondary" fontWeight={700}>
              {answeredQuestions}/{totalQuestions}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;
