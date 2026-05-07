import { Container, Title, Text, Button, Group, Box } from '@mantine/core';

export function Hero() {
  return (
    <Box 
      style={{ 
        height: '60vh', 
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=2000")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        color: 'white'
      }}
    >
      <Container size="md">
        <Title order={1} size="4rem" style={{ fontWeight: 900, color: 'white' }}>Glasshouse Retreat</Title>
        <Text size="xl" mt="md" maw={600} style={{ color: 'white' }}>
          My Githouse Retreat. Experience modern luxury tucked away in the heart of the forest. 
          Floor-to-ceiling glass meets timeless design.
        </Text>
        <Group mt={30}>
          <Button size="lg" radius="xl">Check Availability</Button>
          <Button size="lg" radius="xl" variant="white" color="dark">View Gallery</Button>
        </Group>
      </Container>
    </Box>
  );
}
