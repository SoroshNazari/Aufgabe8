import { Grid, Paper, Text, Title, Group, ThemeIcon, SimpleGrid, Card, Button, Timeline, Badge } from '@mantine/core';
import { IconCalendar, IconMicrophone, IconDoor, IconClock } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { ConferencesService, RoomsService, TalksService } from '../../api';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
    const navigate = useNavigate();

    // Get current user role
    const getCurrentUserRole = () => {
        const token = localStorage.getItem('auth_token');
        if (!token) return null;
        try {
            const base64Credentials = token.replace('Basic ', '');
            const credentials = atob(base64Credentials);
            return credentials.split(':')[0];
        } catch {
            return null;
        }
    };

    const userRole = getCurrentUserRole();
    const isAdmin = userRole === 'admin';

    // Fetch Real Data
    const { data: conferences } = useQuery({ queryKey: ['conferences'], queryFn: () => ConferencesService.getConferences() });
    const { data: rooms } = useQuery({ queryKey: ['rooms'], queryFn: () => RoomsService.getRooms() });

    // Fetch ALL Talks (Expensive but needed for "Real Data" overview)
    const { data: allTalks, isLoading: loadingTalks } = useQuery({
        queryKey: ['allTalks', conferences?.length],
        queryFn: async () => {
            if (!conferences) return [];
            const promises = conferences.map(c => TalksService.getTalksForConference(c.id));
            const results = await Promise.all(promises);
            // Flat map to get single array of talks
            return results.flat();
        },
        enabled: !!conferences && conferences.length > 0
    });

    // Stats Calculations
    const confCount = conferences?.length || 0;
    const roomCount = rooms?.length || 0;
    const talkCount = allTalks?.length || 0;

    // Upcoming Talks (Sorted by date)
    const upcomingTalks = allTalks
        ?.filter(t => t.startTime && new Date(t.startTime) > new Date()) // Only future
        .sort((a, b) => new Date(a.startTime!).getTime() - new Date(b.startTime!).getTime())
        .slice(0, 5); // Take top 5

    // Stats Data
    const stats = [
        { label: 'Conferences', value: confCount, icon: IconCalendar, color: 'blue' },
        { label: 'Talks', value: loadingTalks ? '...' : talkCount, icon: IconMicrophone, color: 'grape' },
        { label: 'Rooms', value: roomCount, icon: IconDoor, color: 'green' },
    ];

    const StatCards = stats.map((stat) => (
        <Paper withBorder p="md" radius="md" key={stat.label}>
            <Group justify="space-between">
                <Text size="xs" c="dimmed" fw={700} tt="uppercase">
                    {stat.label}
                </Text>
                <ThemeIcon color={stat.color} variant="light" size={38} radius="md">
                    <stat.icon size={24} />
                </ThemeIcon>
            </Group>

            <Group align="flex-end" gap="xs" mt={25}>
                <Text fw={700} size="xl" lh={1}>{stat.value}</Text>
            </Group>

            <Text fz="xs" c="dimmed" mt={7}>
                Live Data
            </Text>
        </Paper>
    ));

    return (
        <div>
            <Group justify="space-between" mb="xl">
                <div>
                    <Title order={2}>Dashboard</Title>
                    <Text c="dimmed">Overview of your conference system</Text>
                </div>
                <Text c="dimmed" size="sm">{new Date().toLocaleDateString()}</Text>
            </Group>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md" mb="xl">
                {StatCards}
            </SimpleGrid>

            <Grid gutter="xl">
                <Grid.Col span={{ base: 12, md: 8 }}>
                    <Card withBorder radius="md" p="xl">
                        <Group justify="space-between" mb="lg">
                            <Title order={4}>Upcoming Talks</Title>
                            <Button variant="subtle" size="xs" onClick={() => navigate('/talks')}>View All</Button>
                        </Group>

                        {upcomingTalks && upcomingTalks.length > 0 ? (
                            <Timeline active={upcomingTalks.length} bulletSize={24} lineWidth={2}>
                                {upcomingTalks.map(talk => (
                                    <Timeline.Item
                                        key={talk.id}
                                        bullet={<IconClock size={12} />}
                                        title={talk.title}
                                    >
                                        <Text c="dimmed" size="sm">
                                            {new Date(talk.startTime!).toLocaleString()}
                                            {talk.roomName && ` • ${talk.roomName}`}
                                        </Text>
                                        <Group mt={5}>
                                            <Badge
                                                color={talk.status === 'ACCEPTED' ? 'green' : 'blue'}
                                                size="sm"
                                            >
                                                {talk.status}
                                            </Badge>
                                            <Text size="xs" c="dimmed">by {talk.speakerName}</Text>
                                        </Group>
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        ) : (
                            <Text c="dimmed" ta="center" py="xl">
                                No upcoming talks found. <br />
                                <Button variant="subtle" size="xs" mt="sm" onClick={() => navigate('/conferences')}>
                                    Schedule a Talk
                                </Button>
                            </Text>
                        )}
                    </Card>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 4 }}>
                    <Card withBorder radius="md" p="xl" h="100%">
                        <Title order={4} mb="md">Quick Actions</Title>
                        <SimpleGrid cols={1} spacing="sm">
                            {isAdmin && (
                                <Button variant="gradient" gradient={{ from: 'blue', to: 'indigo' }} fullWidth onClick={() => navigate('/conferences/new')}>
                                    + Create Conference
                                </Button>
                            )}
                            {isAdmin && (
                                <Button variant="light" fullWidth onClick={() => navigate('/rooms')}>
                                    Manage Rooms
                                </Button>
                            )}
                        </SimpleGrid>

                        {/* 
                          "Recent Activity" Removed because backend has no audit log.
                           Instead, showing smallest/stats or just Quick Actions.
                        */}
                    </Card>
                </Grid.Col>
            </Grid>
        </div>
    );
}
