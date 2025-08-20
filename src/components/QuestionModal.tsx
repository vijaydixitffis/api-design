import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  Divider,
  LinearProgress,
  Slider,
  useTheme,
} from '@mui/material';
import { Question } from '../types/assessment';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '95%', sm: '90%', md: '960px' },
  maxHeight: '90vh',
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: { xs: 2, sm: 3, md: 4 },
  display: 'flex',
  flexDirection: 'column',
  outline: 'none',
};

interface QuestionModalProps {
  open: boolean;
  onClose: () => void;
  questions: Question[];
  onComplete: (updatedQuestions: Question[]) => void;
  categoryName: string;
  onPrevCategory?: () => void;
  onNextCategory?: () => void;
  isLastCategory?: boolean;
}

const QuestionModal: React.FC<QuestionModalProps> = ({
  open,
  onClose,
  questions,
  onComplete,
  categoryName,
  onPrevCategory,
  onNextCategory,
  isLastCategory = false,
}) => {
  const theme = useTheme();
  const [localQuestions, setLocalQuestions] = useState<Question[]>([]);
  const [hasChanges, setHasChanges] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    if (open) {
      setLocalQuestions([...questions]);
      setHasChanges(false);
      // Reset scroll to top when modal opens
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      // Measure scrollability after layout
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          const el = scrollRef.current;
          const needsScroll = el.scrollHeight > el.clientHeight + 1;
          setShowScrollHint(needsScroll);
        }
      });
    }
  }, [open, questions]);

  // Ensure scroll resets when questions/category change
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [questions]);

  const totalQuestions = localQuestions.length;
  const answeredQuestions = localQuestions.filter(q => q.answered).length;
  const isComplete = answeredQuestions === totalQuestions;

  const handleResponse = (index: number, response: boolean) => {
    const updatedQuestions = [...localQuestions];
    updatedQuestions[index] = {
      ...updatedQuestions[index],
      answered: true,
      response,
    };
    setLocalQuestions(updatedQuestions);
    setHasChanges(true);
  };

  const handleComplete = () => {
    onComplete(localQuestions);
    onClose();
  };

  const handlePrevCategory = () => {
    onComplete(localQuestions);
    onPrevCategory && onPrevCategory();
    // Reset scroll when navigating
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    // Re-evaluate hint after nav
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        const el = scrollRef.current;
        setShowScrollHint(el.scrollHeight > el.clientHeight + 1);
      }
    });
  };

  const handleNextCategory = () => {
    onComplete(localQuestions);
    onNextCategory && onNextCategory();
    // Reset scroll when navigating
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    // Re-evaluate hint after nav
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        const el = scrollRef.current;
        setShowScrollHint(el.scrollHeight > el.clientHeight + 1);
      }
    });
  };

  const handleClose = () => {
    if (hasChanges) {
      if (window.confirm('You have unsaved changes. Are you sure you want to leave?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const progress = (answeredQuestions / totalQuestions) * 100;

  return (
    <Modal 
      open={open} 
      onClose={handleClose}
      aria-labelledby="question-modal-title"
      aria-describedby="question-modal-description"
    >
      <Box sx={modalStyle}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" component="h2" id="question-modal-title">
            {categoryName}
          </Typography>
          <IconButton onClick={handleClose} size="small" aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>
        
        <Box mb={2}>
          <Box display="flex" justifyContent="space-between" mb={0.5}>
            <Typography variant="caption" color="text.secondary">
              {answeredQuestions}/{totalQuestions} answered
            </Typography>
            <Typography variant="caption" color="primary" fontWeight="bold">
              {Math.round(progress)}% Complete
            </Typography>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{ 
              height: 8, 
              borderRadius: 4,
              backgroundColor: theme.palette.grey[200],
              '& .MuiLinearProgress-bar': {
                backgroundColor: theme.palette.primary.main,
              },
            }}
          />
        </Box>
        
        <Divider sx={{ mb: 3 }} />
        
        <Box
          ref={scrollRef}
          flexGrow={1}
          mb={3}
          sx={{
            overflowY: 'scroll',
            pr: 1,
            // Make scrollbar explicitly visible and styled
            scrollbarWidth: 'thin', // Firefox
            scrollbarColor: `${theme.palette.grey[400]} ${theme.palette.grey[200]}`,
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: theme.palette.grey[200],
              borderRadius: '8px',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: theme.palette.grey[400],
              borderRadius: '8px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              backgroundColor: theme.palette.grey[500],
            },
            position: 'relative',
          }}
          onScroll={() => {
            if (showScrollHint) setShowScrollHint(false);
          }}
        >
          {localQuestions.map((q, idx) => {
            const val = q.response === undefined ? 1 : (q.response ? 2 : 0);
            return (
              <Box 
                key={idx} 
                mb={2} 
                p={2} 
                sx={{ 
                  borderRadius: 2, 
                  border: '1px solid', 
                  borderColor: 'divider',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Typography variant="subtitle1" sx={{ mr: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {q.text}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="caption" sx={{ color: 'error.main', fontWeight: 700, fontSize: '0.875rem' }}>No</Typography>
                  <Slider
                    value={val}
                    onChange={(_, newVal) => {
                      const v = Array.isArray(newVal) ? newVal[0] : (newVal as number);
                      const updated = [...localQuestions];
                      if (v === 1) {
                        updated[idx] = { ...updated[idx], answered: false, response: undefined };
                      } else if (v === 0) {
                        updated[idx] = { ...updated[idx], answered: true, response: false };
                      } else {
                        updated[idx] = { ...updated[idx], answered: true, response: true };
                      }
                      setLocalQuestions(updated);
                      setHasChanges(true);
                    }}
                    step={1}
                    min={0}
                    max={2}
                    marks={[{ value: 0 }, { value: 2 }]}
                    track={false}
                    sx={{
                      width: 30,
                      mx: 0,
                      '& .MuiSlider-thumb': { width: 12, height: 12 },
                      '& .MuiSlider-mark': { height: 6, width: 6, borderRadius: '50%', bgcolor: theme.palette.grey[500] },
                      '& .MuiSlider-rail': { backgroundColor: theme.palette.grey[400] },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700, fontSize: '0.875rem' }}>Yes</Typography>
                </Box>
              </Box>
            );
          })}

          {showScrollHint && (
            <Box
              sx={{
                position: 'sticky',
                bottom: 0,
                left: 0,
                right: 0,
                height: 32,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                pointerEvents: 'none',
                background: `linear-gradient(180deg, rgba(255,255,255,0) 0%, ${theme.palette.background.paper} 70%)`,
              }}
            >
              <Box
                sx={{
                  pointerEvents: 'auto',
                  bgcolor: 'grey.100',
                  color: 'text.secondary',
                  borderRadius: 5,
                  px: 1.5,
                  py: 0.5,
                  mb: 0.5,
                  fontSize: 12,
                  boxShadow: 1,
                }}
              >
                Scroll to see more
              </Box>
            </Box>
          )}
        </Box>
        
        <Box display="flex" justifyContent="space-between" mt="auto" pt={2}>
          <Button
            variant="outlined"
            color="inherit"
            onClick={handlePrevCategory}
            disabled={!onPrevCategory}
            size="large"
          >
            Previous
          </Button>
          {isLastCategory ? (
            <Button
              variant="contained"
              color="primary"
              onClick={handleComplete}
              disabled={!isComplete}
              endIcon={<CheckCircleIcon />}
              size="large"
            >
              Complete
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary"
              onClick={handleNextCategory}
              disabled={!isComplete}
              size="large"
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default QuestionModal;
