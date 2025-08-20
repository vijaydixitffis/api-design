import React from 'react';
import { Box, Paper, Button } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import SendIcon from '@mui/icons-material/Send';

interface Props {
  onStart: () => void;
  onShowResults: () => void;
  onSubmit: () => void;
  allCompleted: boolean;
}

const ActionBar: React.FC<Props> = ({ onStart, onShowResults, onSubmit, allCompleted }) => {
  return (
    <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mt: 2 }}>
      <Box display="flex" gap={2} justifyContent="center">
        <Button variant="contained" color="success" startIcon={<PlayArrowIcon />} onClick={onStart}>
          Start
        </Button>
        <Button 
          variant="contained" 
          color="info" 
          startIcon={<DoneAllIcon />} 
          onClick={onShowResults}
          disabled={!allCompleted}
        >
          Review Results
        </Button>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<SendIcon />} 
          onClick={onSubmit}
          disabled={!allCompleted}
        >
          Submit
        </Button>
      </Box>
    </Paper>
  );
};

export default ActionBar;
