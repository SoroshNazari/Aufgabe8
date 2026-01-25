import { Button, Container, Paper, Stack, TextInput, Title, Select, Textarea, PasswordInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';

export function CreateProfile() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false);

    const form = useForm({
        initialValues: {
            username: '',
            password: '',
            email: '',
            role: 'ATTENDEE',
            firstName: '',
            lastName: '',
            bio: '',
            organization: '',
        },
        validate: {
            username: (value) => (value.length < 3 ? 'Username must be at least 3 characters' : null),
            password: (value) => (value.length < 6 ? 'Password must be at least 6 characters' : null),
            email: (value) => (!/^\S+@\S+$/.test(value) ? 'Invalid email' : null),
            role: (value) => (!value ? 'Role is required' : null),
        },
    });

    const createUserMutation = useMutation({
        mutationFn: async (values: typeof form.values) => {
            const response = await axios.post('/api/v1/users', {
                username: values.username,
                password: values.password,
                email: values.email,
                role: values.role,
                firstName: values.firstName || undefined,
                lastName: values.lastName || undefined,
                bio: values.bio || undefined,
                organization: values.organization || undefined,
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            alert('Profile created successfully! You can now log in.');
            navigate('/login');
        },
        onError: (error: unknown) => {
            console.error('Error creating user:', error);
            let errorMessage = 'Failed to create user';
            const err = error as { response?: { status?: number; data?: { message?: string } }; message?: string };
            
            if (err.response) {
                if (err.response.status === 401) {
                    errorMessage = 'Unauthorized: Please check if the backend is running and the endpoint is accessible';
                } else if (error.response.status === 409) {
                    errorMessage = error.response.data?.message || 'Username or email already exists';
                } else if (error.response.status === 400) {
                    errorMessage = error.response.data?.message || 'Invalid input data';
                } else {
                    errorMessage = error.response.data?.message || error.response.data?.error || `Server error: ${error.response.status}`;
                }
            } else if (error.request) {
                errorMessage = 'Network error: Could not reach the server. Is the backend running?';
            } else {
                errorMessage = error.message || 'Failed to create user';
            }
            
            form.setErrors({ username: errorMessage });
            alert(errorMessage);
        },
    });

    const handleSubmit = async (values: typeof form.values) => {
        setLoading(true);
        try {
            await createUserMutation.mutateAsync(values);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container size="md" py="xl">
            <Title order={1} mb="xl">Create Profile</Title>
            
            <Paper withBorder p="xl" radius="md">
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <Stack gap="md">
                        <TextInput
                            label="Username"
                            placeholder="Enter username"
                            required
                            {...form.getInputProps('username')}
                        />

                        <PasswordInput
                            label="Password"
                            placeholder="Enter password"
                            required
                            {...form.getInputProps('password')}
                        />

                        <TextInput
                            label="Email"
                            type="email"
                            placeholder="Enter email"
                            required
                            {...form.getInputProps('email')}
                        />

                        <Select
                            label="Role"
                            placeholder="Select role"
                            required
                            data={[
                                { value: 'ADMIN', label: 'Admin' },
                                { value: 'SPEAKER', label: 'Speaker' },
                                { value: 'ATTENDEE', label: 'Attendee' },
                            ]}
                            {...form.getInputProps('role')}
                        />

                        <TextInput
                            label="First Name"
                            placeholder="Enter first name"
                            {...form.getInputProps('firstName')}
                        />

                        <TextInput
                            label="Last Name"
                            placeholder="Enter last name"
                            {...form.getInputProps('lastName')}
                        />

                        <Textarea
                            label="Bio"
                            placeholder="Enter bio"
                            rows={4}
                            {...form.getInputProps('bio')}
                        />

                        <TextInput
                            label="Organization"
                            placeholder="Enter organization"
                            {...form.getInputProps('organization')}
                        />

                        <Button type="submit" loading={loading} fullWidth mt="md">
                            Create Profile
                        </Button>

                        <Button variant="subtle" onClick={() => navigate('/login')} fullWidth>
                            Back to Login
                        </Button>
                    </Stack>
                </form>
            </Paper>
        </Container>
    );
}
