import { Container, SimpleGrid, Stack, Title, Text, List, ThemeIcon, Card } from '@mantine/core';
import { IconCheck, IconBed, IconBath, IconMaximize, IconUsers } from '@tabler/icons-react';

export function PropertyDetails() {
  return (
    <Container size="md" py={80}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={50}>
        <Stack gap="xl">
          <Stack gap="xs">
            <Title order={2}>About this space</Title>
            <Text size="lg" c="dimmed">
              Designed by award-winning architects, The Glasshouse offers an unparalleled connection to nature. 
              The open-plan living area features 360-degree views, while the private bedrooms offer a cozy sanctuary.
            </Text>
          </Stack>

          <SimpleGrid cols={2} spacing="md">
            <Card withBorder radius="md">
              <Stack gap={0} align="center">
                <IconUsers size={24} color="var(--mantine-color-blue-6)" />
                <Text fw={700} size="sm">6 Guests</Text>
              </Stack>
            </Card>
            <Card withBorder radius="md">
              <Stack gap={0} align="center">
                <IconBed size={24} color="var(--mantine-color-blue-6)" />
                <Text fw={700} size="sm">3 Bedrooms</Text>
              </Stack>
            </Card>
            <Card withBorder radius="md">
              <Stack gap={0} align="center">
                <IconBath size={24} color="var(--mantine-color-blue-6)" />
                <Text fw={700} size="sm">2.5 Baths</Text>
              </Stack>
            </Card>
            <Card withBorder radius="md">
              <Stack gap={0} align="center">
                <IconMaximize size={24} color="var(--mantine-color-blue-6)" />
                <Text fw={700} size="sm">2,400 sqft</Text>
              </Stack>
            </Card>
          </SimpleGrid>
        </Stack>

        <Stack gap="xl">
          <Title order={3}>Amenities</Title>
          <List
            spacing="sm"
            size="md"
            center
            icon={
              <ThemeIcon color="teal" size={24} radius="xl">
                <IconCheck size={16} />
              </ThemeIcon>
            }
          >
            <List.Item>Gourmet Chef's Kitchen</List.Item>
            <List.Item>Private Outdoor Hot Tub</List.Item>
            <List.Item>High-speed Starlink Internet</List.Item>
            <List.Item>Floor-to-ceiling Fireplace</List.Item>
            <List.Item>EV Charging Station</List.Item>
          </List>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}
