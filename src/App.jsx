import { Box } from '@mui/material';
import {UpperSection} from './UpperSection';
import {LowerSection} from './LowerSection';
import CssBaseline from '@mui/material/CssBaseline';

export const App = () => {
  
  return (
    <Box sx={{
      bgcolor: 'black',
      color: 'white',
      minHeight: '100vh',
    }}>
      <CssBaseline />
      <UpperSection />
      <LowerSection />
    </Box>
  );
};
