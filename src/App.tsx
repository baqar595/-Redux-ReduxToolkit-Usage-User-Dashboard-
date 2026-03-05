import { Box, CSSReset } from '@chakra-ui/react';
import { UserDashboard } from './components/UserDashboard';

function App() {
  return (
    <Box minH="100vh" bg="gray.50">
      <CSSReset />
      <UserDashboard />
    </Box>
  );
}

export default App;