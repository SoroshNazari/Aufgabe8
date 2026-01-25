import { Container, Title, Paper, Stack, Text, Group, Avatar, Badge } from '@mantine/core';
import { IconUser } from '@tabler/icons-react';

export function Profile() {
    // Get current user from auth token
    const getCurrentUser = () => {
        const token = localStorage.getItem('auth_token');
        if (!token) return null;

        try {
            const base64Credentials = token.replace('Basic ', '');
            const credentials = atob(base64Credentials);
            const username = credentials.split(':')[0];
            return username;
        } catch {
            return null;
        }
    };

    const user = getCurrentUser();
    const userRole = user?.toUpperCase() || 'USER';

    return (
        <Container size="md" py="xl">
            <Title order={1} mb="xl">Profile</Title>
            
            <Paper withBorder p="xl" radius="md">
                <Stack gap="lg">
                    <Group>
                        <Avatar size="xl" radius="xl" color="blue">
                            <IconUser size={40} />
                        </Avatar>
                        <div>
                            <Title order={3}>{user || 'User'}</Title>
                            <Badge color="blue" mt="xs">{userRole}</Badge>
                        </div>
                    </Group>

                    <div>
                        <Text size="sm" c="dimmed" mb="xs">Username</Text>
                        <Text fw={500}>{user || 'N/A'}</Text>
                    </div>

                    <div>
                        <Text size="sm" c="dimmed" mb="xs">Role</Text>
                        <Text fw={500}>{userRole}</Text>
                    </div>

                    <div>
                        <Text size="sm" c="dimmed" mb="xs">Email</Text>
                        <Text fw={500}>{user ? `${user}@comasys.local` : 'N/A'}</Text>
                    </div>
                </Stack>
            </Paper>
        </Container>
    );
}
