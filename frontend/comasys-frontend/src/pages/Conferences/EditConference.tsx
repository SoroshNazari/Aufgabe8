import { Button, Container, Group, TextInput, Title, ColorInput, Paper, Stack, LoadingOverlay } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ConferencesService } from '../../api';

export function EditConference() {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const isEditing = !!id;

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

    // Fetch if editing - hooks must be called before any early returns
    const { data: conference, isLoading: loadingFetch } = useQuery({
        queryKey: ['conference', id],
        queryFn: () => ConferencesService.getConferences(), // Ideally getConference(id), but using list for now or we update the API call
        enabled: isEditing && isAdmin,
        select: (data) => data.find(c => c.id === id) // Client-side filter fallback if single endpoint missing
    });

    const form = useForm({
        initialValues: {
            name: '',
            startDate: null as Date | null,
            endDate: null as Date | null,
            primaryColor: '#228be6',
            logoUrl: '',
        },
        validate: {
            startDate: (val) => (!val ? 'Required' : null),
            endDate: (val) => (!val ? 'Required' : null),
        },
    });

    // Hydrate form on load
    useEffect(() => {
        if (conference) {
            form.setValues({
                name: conference.name,
                startDate: conference.startDate ? new Date(conference.startDate) : null,
                endDate: conference.endDate ? new Date(conference.endDate) : null,
                primaryColor: '#228be6', // Default as API doesn't return this yet in DTO? Check DTO.
                logoUrl: '',
            });
        }
    }, [conference, form]);

    const mutation = useMutation({
        mutationFn: (values: typeof form.values) => {
            const payload = {
                name: values.name,
                startDate: values.startDate ? new Date(values.startDate).toISOString().split('T')[0] : '',
                endDate: values.endDate ? new Date(values.endDate).toISOString().split('T')[0] : '',
                primaryColor: values.primaryColor,
                logoUrl: values.logoUrl
            };

            if (isEditing && id) {
                // We need to implement update endpoint in API or verify if it exists. 
                // Updated spec has PUT /conferences/{id}.
                return ConferencesService.updateConference(id, payload);
            } else {
                return ConferencesService.createConference(payload);
            }
        },
        onError: (err: unknown) => {
            console.error(err);
            const error = err as { body?: { message?: string }; status?: number; message?: string };
            alert('Failed to save conference: ' + (error.body?.message || error.status || error.message));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['conferences'] });
            navigate('/conferences');
        },
    });

    // Redirect non-admin users - after all hooks
    if (!isAdmin) {
        navigate('/conferences');
        return null;
    }

    return (
        <Container size="sm" py="xl">
            <Title order={2} mb="xl">{isEditing ? 'Edit Conference' : 'New Conference'}</Title>

            <Paper withBorder radius="md" p="xl" pos="relative">
                <LoadingOverlay visible={mutation.isPending || loadingFetch} />

                <form onSubmit={form.onSubmit((values) => mutation.mutate(values))}>
                    <Stack>
                        <TextInput
                            label="Conference Name"
                            placeholder="e.g. JavaLand 2026"
                            required
                            {...form.getInputProps('name')}
                        />

                        <Group grow>
                            <DateInput
                                label="Start Date"
                                placeholder="Select date"
                                required
                                {...form.getInputProps('startDate')}
                            />
                            <DateInput
                                label="End Date"
                                placeholder="Select date"
                                required
                                {...form.getInputProps('endDate')}
                            />
                        </Group>

                        <ColorInput
                            label="Brand Color"
                            placeholder="#228be6"
                            {...form.getInputProps('primaryColor')}
                        />

                        <TextInput
                            label="Logo URL"
                            placeholder="https://..."
                            {...form.getInputProps('logoUrl')}
                        />

                        {Object.keys(form.errors).length > 0 && (
                            <div style={{ color: 'red', textAlign: 'center', fontSize: '14px', marginTop: '10px' }}>
                                Bitte alle Pflichtfelder ausfüllen!
                            </div>
                        )}

                        <Group justify="flex-end" mt="xl">
                            <Button variant="default" onClick={() => navigate('/conferences')}>Cancel</Button>
                            <Button type="submit">{isEditing ? 'Save Changes' : 'Create Conference'}</Button>
                        </Group>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
