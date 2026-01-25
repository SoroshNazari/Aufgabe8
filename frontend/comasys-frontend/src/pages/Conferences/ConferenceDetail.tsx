import { ActionIcon, Button, Container, Group, Paper, Tabs, Text, ThemeIcon, Title } from '@mantine/core';
import { IconCalendar, IconEdit, IconMapPin, IconMicrophone, IconTrash } from '@tabler/icons-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { ConferencesService, TalksService } from '../../api';

export function ConferenceDetail() {
    const { id } = useParams();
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

    // Fetch Conference
    const { data: conferences } = useQuery({ queryKey: ['conferences'], queryFn: () => ConferencesService.getConferences() });
    const conference = conferences?.find(c => c.id === id);

    // Fetch Talks for this conference
    const { data: talks } = useQuery({
        queryKey: ['talks', id],
        queryFn: () => TalksService.getTalksForConference(id!),
        enabled: !!id
    });

    const deleteMutation = useMutation({
        mutationFn: () => ConferencesService.deleteConference(id!),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['conferences'] });
            navigate('/conferences');
        }
    });

    if (!conference) return <Container py="xl"><Text>Loading or Not Found...</Text></Container>;

    return (
        <Container size="lg" py="xl">
            {/* Header */}
            <Paper withBorder p="xl" radius="md" mb="xl">
                <Group justify="space-between" align="flex-start">
                    <div>
                        <Title order={1} mb="xs">{conference.name}</Title>
                        <Group gap="lg">
                            <Group gap={5}>
                                <ThemeIcon variant="light" color="blue" size="sm"><IconCalendar size={14} /></ThemeIcon>
                                <Text size="sm" c="dimmed">
                                    {conference.startDate ? new Date(conference.startDate).toLocaleDateString() : 'N/A'} - {conference.endDate ? new Date(conference.endDate).toLocaleDateString() : 'N/A'}
                                </Text>
                            </Group>
                            {/* Mocked Location */}
                            <Group gap={5}>
                                <ThemeIcon variant="light" color="red" size="sm"><IconMapPin size={14} /></ThemeIcon>
                                <Text size="sm" c="dimmed">Hamburg, Germany</Text>
                            </Group>
                        </Group>
                    </div>
                    {isAdmin && (
                        <Group>
                            <Button leftSection={<IconEdit size={16} />} variant="default" onClick={() => navigate(`/conferences/${id}/edit`)}>
                                Edit
                            </Button>
                            <ActionIcon variant="subtle" color="red" size="lg" onClick={() => { if (confirm('Delete?')) deleteMutation.mutate() }}>
                                <IconTrash size={20} />
                            </ActionIcon>
                        </Group>
                    )}
                </Group>
            </Paper>

            {/* Content Tabs */}
            <Tabs defaultValue="overview">
                <Tabs.List mb="lg">
                    <Tabs.Tab value="overview">Overview</Tabs.Tab>
                    <Tabs.Tab value="schedule" leftSection={<IconMicrophone size={14} />}>Schedule ({talks?.length || 0})</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="overview">
                    <Text>Welcome to the conference management page for {conference.name}.</Text>
                    {isAdmin && (
                        <Button mt="xl" onClick={() => navigate(`/conferences/${id}/submit-talk`)}>
                            Submit a Proposal
                        </Button>
                    )}
                </Tabs.Panel>

                <Tabs.Panel value="schedule">
                    {talks?.map(talk => (
                        <Paper key={talk.id} withBorder p="md" mb="sm">
                            <Group justify="space-between">
                                <div>
                                    <Text fw={600}>{talk.title}</Text>
                                    <Text size="xs" c="dimmed">{talk.speakerName}</Text>
                                </div>
                                <Button variant="light" size="xs" onClick={() => navigate(`/talks/${talk.id}`)}>
                                    View
                                </Button>
                            </Group>
                        </Paper>
                    ))}
                </Tabs.Panel>
            </Tabs>
        </Container>
    );
}
