import { Button, Checkbox, Container, Divider, Group, Paper, PasswordInput, Text, TextInput, Title, Stack, Anchor, Flex, Box, LoadingOverlay, Collapse } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconBrandGoogle, IconBrandWindows, IconCheck, IconMail, IconLock } from '@tabler/icons-react';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { OpenAPI } from '../../api';
import './Login.css'; // We'll add some custom styles for the background

export function Login() {
    const [loading, setLoading] = useState(false);
    const [showTestAccounts, setShowTestAccounts] = useState(false);
    const navigate = useNavigate();
    const form = useForm({
        initialValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
        validate: {
            email: (val) => (val.length < 3 ? 'Username too short' : null),
            password: (val) => (val.length <= 4 ? 'Password should include at least 5 characters' : null),
        },
    });

    const handleSubmit = async (values: typeof form.values) => {
        setLoading(true);
        try {
            // Basic Auth Test
            // Note: In a real app, you'd want to use a more robust auth mechanism or store tokens.
            // For this project/Basic Auth, we verify via /auth/me and then set the header globally.
            const authHeader = 'Basic ' + btoa(`${values.email}:${values.password}`);

            await axios.get('/api/v1/auth/me', {
                headers: { 'Authorization': authHeader }
            });

            // If successful, set global defaults and persist
            localStorage.setItem('auth_token', authHeader);

            OpenAPI.HEADERS = {
                'Authorization': authHeader
            };

            // Also set for axios if we use it directly elsewhere (optional but good practice)
            axios.defaults.headers.common['Authorization'] = authHeader;

            navigate('/dashboard');
        } catch (error: unknown) {
            console.error(error);
            const err = error as { response?: { status?: number; data?: { message?: string } }; message?: string };
            alert('Login Error: ' + (err.response?.status || err.message));
            form.setErrors({ email: 'Login Failed: ' + (err.response?.data?.message || err.message), password: ' ' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <Flex mih="100vh">
                {/* Left Side: Hero */}
                <Box visibleFrom="md" w="50%" className="login-hero">
                    <div className="hero-content">
                        <Group gap="xs" mb="xl">
                            <div className="logo-icon"><IconCheck size={32} /></div>
                            <Text size="xl" fw={900} c="white">CoMaSys</Text>
                        </Group>
                        <Title c="white" order={1} size={48} fw={900} mb="md">Professional Conference Management</Title>
                        <Text c="blue.1" size="xl" mb={50} maw={500}>
                            Streamline your events with the world's leading platform. Trusted by thousands of organizers globally.
                        </Text>
                    </div>
                    <div className="hero-overlay"></div>
                    <div className="hero-pattern"></div>
                </Box>

                {/* Right Side: Form */}
                <Flex w={{ base: '100%', md: '50%' }} align="center" justify="center" bg="gray.0">
                    <Container size={420} my={40} w="100%">
                        <Title ta="left" fw={900}>Welcome Back</Title>
                        <Text c="dimmed" size="sm" ta="left" mt={5}>
                            Please enter your details to access your dashboard
                        </Text>

                        <Paper withBorder shadow="md" p={30} mt={30} radius="md" bg="white">
                            <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
                            <form onSubmit={form.onSubmit(handleSubmit)}>
                                <TextInput
                                    label="Username or Email"
                                    placeholder="username"
                                    leftSection={<IconMail size={16} />}
                                    required
                                    {...form.getInputProps('email')}
                                />
                                <PasswordInput
                                    label="Password"
                                    placeholder="Your password"
                                    required
                                    mt="md"
                                    leftSection={<IconLock size={16} />}
                                    {...form.getInputProps('password')}
                                />

                                <Group justify="space-between" mt="lg">
                                    <Checkbox label="Keep me logged in" {...form.getInputProps('rememberMe', { type: 'checkbox' })} />
                                    <Anchor component="button" size="sm">
                                        Forgot password?
                                    </Anchor>
                                </Group>

                                <Button fullWidth mt="xl" size="md" type="submit" loading={loading}>
                                    Sign In
                                </Button>
                            </form>

                            <Divider label="Or continue with" labelPosition="center" my="lg" />

                            <Group grow mb="md" mt="md">
                                <Button leftSection={<IconBrandGoogle size={16} />} variant="default" radius="xl">Google</Button>
                                <Button leftSection={<IconBrandWindows size={16} />} variant="default" radius="xl">Microsoft</Button>
                            </Group>

                            <Text ta="center" mt="md">
                                Don&apos;t have an account?{' '}
                                <Anchor 
                                    component="button"
                                    type="button"
                                    fw={700}
                                    onClick={() => navigate('/profile/create')}
                                >
                                    Create an account
                                </Anchor>
                            </Text>

                            <Divider my="md" />

                            <Stack gap="xs">
                                <Anchor
                                    component="button"
                                    type="button"
                                    size="sm"
                                    onClick={() => setShowTestAccounts(!showTestAccounts)}
                                    ta="center"
                                >
                                    {showTestAccounts ? 'Hide' : 'Show'} Test Accounts
                                </Anchor>
                                <Collapse in={showTestAccounts}>
                                    <Paper p="sm" bg="gray.0" radius="md">
                                        <Text size="xs" fw={700} mb="xs">Test Accounts (Development):</Text>
                                        <Stack gap={4}>
                                            <Text size="xs">
                                                <strong>Admin:</strong> admin / admin
                                            </Text>
                                            <Text size="xs">
                                                <strong>Speaker:</strong> speaker / password
                                            </Text>
                                            <Text size="xs">
                                                <strong>Attendee:</strong> attendee / password
                                            </Text>
                                        </Stack>
                                    </Paper>
                                </Collapse>
                            </Stack>
                        </Paper>
                    </Container>
                </Flex>
            </Flex>
        </div>
    );
}
