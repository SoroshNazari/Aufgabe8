import { Button, Container, Group, NumberInput, Paper, Stack, Textarea, TextInput, Title, Select, Divider } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { TalksService, RoomsService } from '../../api';
import { DateTimePicker } from '@mantine/dates';

export function SubmitTalk() {
    const { conferenceId } = useParams();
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

    // Fetch rooms for optional scheduling - hooks must be called before any early returns
    const { data: rooms } = useQuery({
        queryKey: ['rooms'],
        queryFn: () => RoomsService.getRooms(),
        enabled: isAdmin
    });

    const form = useForm({
        initialValues: {
            title: '',
            description: '',
            durationMinutes: 45,
            speakerId: '00000000-0000-0000-0000-000000000000', // Placeholder UUID
            speakerName: '',
            roomId: '',
            startTime: null as Date | null
        },
        validate: {
            speakerName: (value) => (!value || value.trim().length === 0 ? 'Speaker name is required' : null),
        }
    });

    const mutation = useMutation({
        mutationFn: async (values: typeof form.values) => {
            // Create the talk first
            const createdTalk = await TalksService.createTalk(conferenceId!, {
                title: values.title,
                description: values.description,
                durationMinutes: values.durationMinutes,
                speakerId: values.speakerId,
                speakerName: values.speakerName
            });

            // If room and time are provided, schedule the talk
            if (values.roomId && values.startTime) {
                const startTimeDate = values.startTime instanceof Date ? values.startTime : new Date(values.startTime);
                const scheduledTalk = await TalksService.scheduleTalk(createdTalk.id, {
                    roomId: values.roomId,
                    startTime: startTimeDate.toISOString()
                });
                // Return the scheduled talk which has room information
                return scheduledTalk;
            }

            return createdTalk;
        },
        onSuccess: () => {
            // Invalidate all talk-related queries to ensure fresh data
            queryClient.invalidateQueries({ queryKey: ['talks'] });
            queryClient.invalidateQueries({ queryKey: ['talk'] });
            queryClient.invalidateQueries({ queryKey: ['conferences'] });
            navigate('/talks');
        },
        onError: (err: unknown) => {
            const error = err as { body?: { message?: string }; message?: string };
            alert('Failed to create talk: ' + (error.body?.message || error.message));
        }
    });

    // Redirect non-admin users - after all hooks
    if (!isAdmin) {
        navigate('/talks');
        return null;
    }

    return (
        <Container size="sm" py="xl">
            <Title order={2} mb="xl">Submit a New Talk</Title>

            <Paper withBorder radius="md" p="xl">
                <form onSubmit={form.onSubmit((values) => mutation.mutate(values))}>
                    <Stack>
                        <TextInput
                            label="Talk Title"
                            placeholder="e.g. Advanced Patterns in React"
                            required
                            {...form.getInputProps('title')}
                        />

                        <Textarea
                            label="Description"
                            placeholder="What is your talk about?"
                            minRows={4}
                            {...form.getInputProps('description')}
                        />

                        <NumberInput
                            label="Duration (minutes)"
                            defaultValue={45}
                            {...form.getInputProps('durationMinutes')}
                        />

                        <TextInput
                            label="Speaker Name"
                            placeholder="e.g. John Doe"
                            required
                            {...form.getInputProps('speakerName')}
                        />

                        <TextInput
                            label="Speaker ID (UUID)"
                            description="Enter your Speaker UUID (Temporary for Prototype)"
                            placeholder="UUID..."
                            required
                            {...form.getInputProps('speakerId')}
                        />

                        <Divider label="Optional: Schedule Talk" labelPosition="center" my="md" />

                        <Select
                            label="Room (Optional)"
                            description="Assign a room to this talk"
                            placeholder="Choose room..."
                            data={rooms?.map(r => ({ value: r.id, label: `${r.name} (Capacity: ${r.capacity})` })) || []}
                            clearable
                            {...form.getInputProps('roomId')}
                        />

                        <DateTimePicker
                            label="Start Time (Optional)"
                            description="When should this talk start?"
                            placeholder="Pick date and time"
                            clearable
                            {...form.getInputProps('startTime')}
                        />

                        <Group justify="flex-end" mt="xl">
                            <Button variant="default" onClick={() => navigate('/talks')}>Cancel</Button>
                            <Button type="submit" loading={mutation.isPending}>Submit Proposal</Button>
                        </Group>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
