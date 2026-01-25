import { ActionIcon, Badge, Button, Card, Container, Group, SimpleGrid, Text, TextInput, Title, Menu, ThemeIcon } from '@mantine/core';
import { IconSearch, IconPlus, IconCalendar, IconDotsVertical, IconEdit, IconTrash } from '@tabler/icons-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { ConferencesService } from '../../api';
import { useNavigate } from 'react-router-dom';

export function ConferenceList() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
    const navigate = useNavigate();
    const queryClient = useQueryClient();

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

    const { data: conferences, isLoading } = useQuery({
        queryKey: ['conferences'],
        queryFn: () => ConferencesService.getConferences()
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => ConferencesService.deleteConference(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['conferences'] });
        }
    });

    const filtered = conferences?.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
        const now = new Date();

        // Wait, for 'past', we want end < now. If end is missing, we assume it's NOT past (so far future).
        // For 'upcoming', we want start > now. If start is missing, we assume it's NOT upcoming (so past).

        if (!matchesSearch) return false;

        if (filter === 'upcoming') return c.startDate ? new Date(c.startDate) > now : false;
        if (filter === 'past') return c.endDate ? new Date(c.endDate) < now : false;
        return true;
    });

    return (
        <Container fluid>
            <Group justify="space-between" mb="xl">
                <div>
                    <Title order={2}>Conferences</Title>
                    <Text c="dimmed" size="sm">Manage all your events in one place</Text>
                </div>
                {isAdmin && (
                    <Button
                        leftSection={<IconPlus size={16} />}
                        variant="gradient"
                        gradient={{ from: 'blue', to: 'indigo' }}
                        onClick={() => navigate('/conferences/new')}
                    >
                        Create Conference
                    </Button>
                )}
            </Group>

            <Card withBorder radius="md" mb="xl" p="sm">
                <Group>
                    <TextInput
                        placeholder="Search conferences..."
                        leftSection={<IconSearch size={16} />}
                        style={{ flex: 1 }}
                        value={search}
                        onChange={(e) => setSearch(e.currentTarget.value)}
                    />
                    <Button variant={filter === 'all' ? 'filled' : 'default'} onClick={() => setFilter('all')}>All</Button>
                    <Button variant={filter === 'upcoming' ? 'filled' : 'default'} onClick={() => setFilter('upcoming')}>Upcoming</Button>
                    <Button variant={filter === 'past' ? 'filled' : 'default'} onClick={() => setFilter('past')}>Past</Button>
                </Group>
            </Card>

            {isLoading ? (
                <Text>Loading...</Text>
            ) : (
                <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
                    {filtered?.map(conf => (
                        <Card key={conf.id} shadow="sm" padding="lg" radius="md" withBorder className="conference-card">
                            <Card.Section withBorder inheritPadding py="xs" bg="gray.0">
                                <Group justify="space-between">
                                    <Badge variant="light" color={conf.primaryColor || 'blue'}>Upcoming</Badge>
                                    {isAdmin && (
                                        <Menu shadow="md" width={200}>
                                            <Menu.Target>
                                                <ActionIcon variant="transparent" color="gray"><IconDotsVertical size={16} /></ActionIcon>
                                            </Menu.Target>
                                            <Menu.Dropdown>
                                                <Menu.Item leftSection={<IconEdit size={14} />} onClick={() => navigate(`/conferences/${conf.id}/edit`)}>Edit</Menu.Item>
                                                <Menu.Item leftSection={<IconTrash size={14} />} color="red" onClick={() => { if (confirm('Delete?')) deleteMutation.mutate(conf.id) }}>Delete</Menu.Item>
                                            </Menu.Dropdown>
                                        </Menu>
                                    )}
                                </Group>
                            </Card.Section>

                            <Group mt="md" mb="xs">
                                <ThemeIcon size="xl" radius="xl" variant="light" color={conf.primaryColor || 'blue'}>
                                    <Text fw={700} size="sm">{conf.name.substring(0, 2).toUpperCase()}</Text>
                                </ThemeIcon>
                                <div style={{ flex: 1 }}>
                                    <Text fw={600} size="lg" lineClamp={1}>{conf.name}</Text>
                                    <Group gap={4}>
                                        <IconCalendar size={14} color="gray" />
                                        <Text size="xs" c="dimmed">
                                            {new Date(conf.startDate!).toLocaleDateString()} - {new Date(conf.endDate!).toLocaleDateString()}
                                        </Text>
                                    </Group>
                                </div>
                            </Group>

                            {/* Stats removed as ConferenceDTO doesn't support them efficiently yet */}


                            <Button variant="light" fullWidth mt="md" radius="md" onClick={() => navigate(`/conferences/${conf.id}`)}>
                                View Details
                            </Button>
                        </Card>
                    ))}
                </SimpleGrid>
            )}
        </Container>
    );
}
