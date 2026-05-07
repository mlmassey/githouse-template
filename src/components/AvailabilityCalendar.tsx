import { Container, Title, Stack, Text, Center, Box } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { useState } from 'react';

export function AvailabilityCalendar() {
  const [value, setValue] = useState<[Date | null, Date | null]>([null, null]);

  return (
    <Box style={{ backgroundColor: 'var(--mantine-color-gray-0)' }} py={80}>
      <Container size="md">
        <Stack align="center" gap="xl">
          <Stack gap="xs" align="center">
            <Title order={2}>Check Availability</Title>
            <Text c="dimmed">Select your dates to see real-time availability</Text>
          </Stack>
          
          <Center>
            <DatePicker 
              type="range" 
              value={value} 
              onChange={setValue} 
              size="xl"
              numberOfColumns={2}
            />
          </Center>
        </Stack>
      </Container>
    </Box>
  );
}
