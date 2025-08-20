import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  CssBaseline,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import { assessmentData } from './data/assessmentData';
import CategoryCard from './components/CategoryCard';
import QuestionModal from './components/QuestionModal';
import ResultDialog from './components/ResultDialog';
import Header from './components/Header';
import OverallProgress from './components/OverallProgress';
import ActionBar from './components/ActionBar';
import { Category, Question } from './types/assessment';

// Create a theme instance
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 600,
    },
    h2: {
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            boxShadow: '0 8px 30px 0 rgba(0,0,0,0.1)',
          },
        },
      },
    },
  },
});

const App: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showResults, setShowResults] = useState(false);

  // Initialize categories from data
  useEffect(() => {
    setCategories(assessmentData);
  }, []);

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
  };

  const handleCloseModal = () => {
    setSelectedCategory(null);
  };

  const getSelectedIndex = () => {
    if (!selectedCategory) return -1;
    return categories.findIndex(c => c.id === selectedCategory.id);
  };

  const handlePrevCategoryNav = () => {
    const idx = getSelectedIndex();
    if (idx > 0) {
      setSelectedCategory(categories[idx - 1]);
    }
  };

  const handleNextCategoryNav = () => {
    const idx = getSelectedIndex();
    if (idx >= 0 && idx < categories.length - 1) {
      setSelectedCategory(categories[idx + 1]);
    }
  };

  const handleQuestionsUpdate = (updatedQuestions: Question[]) => {
    if (!selectedCategory) return;
    
    const updatedCategories = categories.map(cat => {
      if (cat.id === selectedCategory.id) {
        const allAnswered = updatedQuestions.every(q => q.answered);
        return {
          ...cat,
          questions: updatedQuestions,
          completed: allAnswered,
        };
      }
      return cat;
    });
    
    setCategories(updatedCategories);
    setSelectedCategory(null);
  };

  const handleShowResults = () => {
    setShowResults(true);
  };

  // Clear all responses and reset state on submit
  const handleSubmit = () => {
    setCategories(assessmentData);
    setSelectedCategory(null);
    setShowResults(false);
  };

  const allCategoriesCompleted = categories.length > 0 && 
    categories.every(cat => cat.completed);
  
  const completedCategories = categories.filter(cat => cat.completed).length;
  const totalCategories = categories.length;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Header />

        <Box sx={{ flexGrow: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '16px' }}>
            {categories.map((category) => (
              <div key={category.id} style={{ gridColumn: 'span 3', minWidth: 0 }}>
                <CategoryCard 
                  category={category} 
                  onStart={() => handleCategorySelect(category)}
                />
              </div>
            ))}
          </div>
        </Box>

        <Box mt={3}>
          <OverallProgress 
            totalQuestions={categories.reduce((acc, c) => acc + c.questions.length, 0)}
            answeredYes={categories.reduce((acc, c) => acc + c.questions.filter(q => q.response).length, 0)}
            completedCategories={completedCategories}
            totalCategories={totalCategories}
          />
        </Box>

        <ActionBar 
          onStart={() => {
            const firstIncomplete = categories.find(c => !c.completed) || categories[0];
            if (firstIncomplete) handleCategorySelect(firstIncomplete);
          }}
          onShowResults={handleShowResults}
          onSubmit={handleSubmit}
          allCompleted={allCategoriesCompleted}
        />

        {selectedCategory && (
          <QuestionModal
            open={Boolean(selectedCategory)}
            onClose={handleCloseModal}
            questions={selectedCategory.questions}
            onComplete={handleQuestionsUpdate}
            categoryName={selectedCategory.name}
            onPrevCategory={getSelectedIndex() > 0 ? handlePrevCategoryNav : undefined}
            onNextCategory={getSelectedIndex() < categories.length - 1 ? handleNextCategoryNav : undefined}
            isLastCategory={getSelectedIndex() === categories.length - 1}
          />
        )}

        <ResultDialog
          open={showResults}
          onClose={() => setShowResults(false)}
          categories={categories}
        />
      </Container>
      
      <Box component="footer" sx={{ py: 2, textAlign: 'center', bgcolor: 'background.paper', mt: 2 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary">
            © 2025 Vijay Dixit API Design Review
          </Typography>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default App;
