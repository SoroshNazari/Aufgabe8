import { Container, Title, Paper, Stack, Text, Button, Group } from '@mantine/core';
import { IconLogout } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

export function Settings() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        navigate('/login');
    };

    return (
        <Container size="md" py="xl">
            <Title order={1} mb="xl">Settings</Title>
            
            <Paper withBorder p="xl" radius="md" mb="md">
                <Stack gap="lg">
                    <div>
                        <Text size="sm" c="dimmed" mb="xs">Account Settings</Text>
                        <Text>Manage your account preferences and settings.</Text>
                    </div>

                    <div>
                        <Text size="sm" c="dimmed" mb="xs">Notifications</Text>
                        <Text>Configure your notification preferences.</Text>
                    </div>

                    <div>
                        <Text size="sm" c="dimmed" mb="xs">Privacy</Text>
                        <Text>Manage your privacy settings.</Text>
                    </div>
                </Stack>
            </Paper>

            <Paper withBorder p="xl" radius="md">
                <Stack gap="md">
                    <Text size="sm" c="dimmed">Danger Zone</Text>
                    <Button
                        color="red"
                        leftSection={<IconLogout size={16} />}
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>
                </Stack>
            </Paper>
        </Container>
    );
}
