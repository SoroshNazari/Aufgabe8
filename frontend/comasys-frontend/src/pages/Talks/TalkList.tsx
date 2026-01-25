import { Badge, Button, Card, Container, Group, Select, SimpleGrid, Text, Title, Tabs, ThemeIcon } from '@mantine/core';
import { IconPlus, IconClock, IconMapPin } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConferencesService, TalksService } from '../../api';

export function TalkList() {
    const navigate = useNavigate();
    const [selectedConf, setSelectedConf] = useState<string | null>(null);
    const [viewMode] = useState<'grid' | 'list'>('grid');
    const [statusFilter, setStatusFilter] = useState<'all' | 'accepted' | 'proposed'>('all');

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

    // 1. Fetch Conferences to populate filter
    const { data: conferences } = useQuery({
        queryKey: ['conferences'],
        queryFn: () => ConferencesService.getConferences()
    });

    // Auto-select first conference
    useEffect(() => {
        if (conferences && conferences.length > 0 && !selectedConf) {
            // Use setTimeout to avoid synchronous setState in effect
            setTimeout(() => {
                setSelectedConf(conferences[0].id);
            }, 0);
        }
    }, [conferences, selectedConf]);

    // 2. Fetch Talks for selected conference
    const { data: talks, isLoading } = useQuery({
        queryKey: ['talks', selectedConf],
        queryFn: () => TalksService.getTalksForConference(selectedConf!),
        enabled: !!selectedConf
    });

    const confOptions = conferences?.map(c => ({ value: c.id, label: c.name })) || [];

    // Get selected conference for primary color
    const selectedConference = conferences?.find(c => c.id === selectedConf);
    const primaryColor = selectedConference?.primaryColor || '#228be6';

    // Filter talks based on status
    const filteredTalks = talks?.filter(talk => {
        if (statusFilter === 'all') return true;
        if (statusFilter === 'accepted') return talk.status === 'ACCEPTED';
        if (statusFilter === 'proposed') return talk.status === 'PROPOSED';
        return true;
    });

    return (
        <Container fluid>
            <Group justify="space-between" mb="xl">
                <Title order={2}>Talks Catalog</Title>
                <Group>
                    <Select
                        placeholder="Select Conference"
                        data={confOptions}
                        value={selectedConf}
                        onChange={setSelectedConf}
                        searchable
                        miw={250}
                    />
                    {isAdmin && (
                        <Button
                            leftSection={<IconPlus size={16} />}
                            onClick={() => navigate(selectedConf ? `/conferences/${selectedConf}/submit-talk` : '#')}
                            disabled={!selectedConf}
                            style={{ backgroundColor: primaryColor }}
                        >
                            Submit Talk
                        </Button>
                    )}
                </Group>
            </Group>

            {/* Tabs for filters */}
            <Tabs 
                value={statusFilter} 
                onChange={(value) => setStatusFilter(value as 'all' | 'accepted' | 'proposed')} 
                mb="lg"
                styles={{
                    tab: {
                        '&[data-active]': {
                            borderColor: primaryColor,
                            color: primaryColor,
                        }
                    }
                }}
            >
                <Tabs.List>
                    <Tabs.Tab value="all">All Talks</Tabs.Tab>
                    <Tabs.Tab value="accepted">Accepted</Tabs.Tab>
                    <Tabs.Tab value="proposed">Proposed</Tabs.Tab>
                </Tabs.List>
            </Tabs>

            {isLoading && <Text>Loading talks...</Text>}

            {!isLoading && filteredTalks && (
                <SimpleGrid cols={viewMode === 'grid' ? { base: 1, md: 3 } : 1} spacing="lg">
                    {filteredTalks.map(talk => (
                        <Card 
                            key={talk.id} 
                            withBorder 
                            radius="md" 
                            padding="lg" 
                            shadow="sm"
                            style={{ 
                                borderTop: `3px solid ${primaryColor}` 
                            }}
                        >
                            <Group justify="space-between" mb="xs">
                                {/* Status Badge */}
                                <Badge
                                    color={talk.status === 'ACCEPTED' ? 'green' : talk.status === 'PROPOSED' ? 'blue' : 'gray'}
                                >
                                    {talk.status}
                                </Badge>
                                {talk.startTime && (
                                    <Text size="xs" c="dimmed">
                                        {new Date(talk.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </Text>
                                )}
                            </Group>

                            <Text fw={700} size="lg" lineClamp={2} mb="md">{talk.title}</Text>

                            <Group gap="xs" mb="md">
                                <ThemeIcon size="xs" color="gray" variant="transparent"><IconClock size={14} /></ThemeIcon>
                                <Text size="sm" c="dimmed">45 min</Text>

                                {talk.roomName && (
                                    <>
                                        <ThemeIcon size="xs" color="gray" variant="transparent" ml="sm"><IconMapPin size={14} /></ThemeIcon>
                                        <Text size="sm" c="dimmed">{talk.roomName}</Text>
                                    </>
                                )}
                            </Group>

                            <Group justify="space-between" align="center" mt="auto">
                                <Group gap={8}>
                                    {/* Avatar placeholder */}
                                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#ddd' }} />
                                    <Text size="sm" fw={500}>{talk.speakerName}</Text>
                                </Group>
                                <Button 
                                    variant="light" 
                                    size="xs" 
                                    onClick={() => navigate(`/talks/${talk.id}`)}
                                    style={{ 
                                        backgroundColor: `${primaryColor}20`,
                                        color: primaryColor,
                                        borderColor: `${primaryColor}40`
                                    }}
                                >
                                    View
                                </Button>
                            </Group>
                        </Card>
                    ))}
                </SimpleGrid>
            )}

            {!isLoading && (!filteredTalks || filteredTalks.length === 0) && (
                <Text c="dimmed" ta="center" mt="xl">
                    {talks && talks.length > 0 
                        ? `No ${statusFilter === 'all' ? '' : statusFilter} talks found for this conference.`
                        : 'No talks found for this conference.'}
                </Text>
            )}
        </Container>
    );
}
