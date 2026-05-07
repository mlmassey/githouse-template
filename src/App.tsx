import { MantineProvider, createTheme, Box } from '@mantine/core';
import { Hero } from './components/Hero';
import { PropertyDetails } from './components/PropertyDetails';
import { AvailabilityCalendar } from './components/AvailabilityCalendar';
import { BookingAction } from './components/BookingAction';

const theme = createTheme({
  primaryColor: 'blue',
  fontFamily: 'Inter, sans-serif',
});

function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      <Box pb={100}>
        <Hero />
        <PropertyDetails />
        <AvailabilityCalendar />
        <BookingAction />
      </Box>
    </MantineProvider>
  );
}

export default App;
