import { AppShell, Burger, Group, Title, NavLink, Box, ActionIcon, Avatar, Popover, Stack, Button, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconDashboard, IconCalendarEvent, IconMicrophone, IconDoor, IconUser, IconLogout, IconSettings } from '@tabler/icons-react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

export function AppLayout() {
    const [opened, { toggle }] = useDisclosure();
    const [menuOpened, { toggle: toggleMenu, close: closeMenu }] = useDisclosure(false);
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path: string) => location.pathname.startsWith(path);

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        navigate('/login');
    };

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{
                width: 250,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}
            padding="md"
            bg="gray.0"
        >
            <AppShell.Header>
                <Group h="100%" px="md" justify="space-between">
                    <Group>
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                        <Group gap="xs" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>
                            <Box c="blue" style={{ display: 'flex' }}><IconCalendarEvent /></Box>
                            <Title order={3}>CoMaSys</Title>
                        </Group>
                    </Group>
                    {/* Header Actions (Profile, etc.) */}
                    <Popover
                        width={200}
                        position="bottom-end"
                        shadow="md"
                        opened={menuOpened}
                        onChange={closeMenu}
                        withinPortal
                        zIndex={10000}
                        trapFocus={false}
                    >
                        <Popover.Target>
                            <ActionIcon
                                variant="subtle"
                                size="lg"
                                style={{ cursor: 'pointer' }}
                                onClick={toggleMenu}
                            >
                                <Avatar size="sm" radius="xl" color="blue">
                                    <IconUser size={18} />
                                </Avatar>
                            </ActionIcon>
                        </Popover.Target>

                        <Popover.Dropdown style={{ pointerEvents: 'auto' }}>
                            <Stack gap={4}>
                                <Text size="xs" fw={700} c="dimmed" mb={4}>Account</Text>
                                <Button
                                    variant="subtle"
                                    justify="flex-start"
                                    leftSection={<IconUser size={16} />}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        closeMenu();
                                        navigate('/profile');
                                    }}
                                    styles={{ root: { justifyContent: 'flex-start', pointerEvents: 'auto' } }}
                                    fullWidth
                                >
                                    Profile
                                </Button>
                                <Button
                                    variant="subtle"
                                    justify="flex-start"
                                    leftSection={<IconSettings size={16} />}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        closeMenu();
                                        navigate('/settings');
                                    }}
                                    styles={{ root: { justifyContent: 'flex-start', pointerEvents: 'auto' } }}
                                    fullWidth
                                >
                                    Settings
                                </Button>
                                <Button
                                    variant="subtle"
                                    justify="flex-start"
                                    color="red"
                                    leftSection={<IconLogout size={16} />}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        closeMenu();
                                        handleLogout();
                                    }}
                                    styles={{ root: { justifyContent: 'flex-start', pointerEvents: 'auto' } }}
                                    fullWidth
                                >
                                    Logout
                                </Button>
                            </Stack>
                        </Popover.Dropdown>
                    </Popover>
                </Group>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <NavLink
                    label="Dashboard"
                    leftSection={<IconDashboard size={20} />}
                    active={location.pathname === '/dashboard'}
                    onClick={() => navigate('/dashboard')}
                    variant="light"
                />
                <NavLink
                    label="Conferences"
                    leftSection={<IconCalendarEvent size={20} />}
                    active={isActive('/conferences')}
                    onClick={() => navigate('/conferences')}
                    variant="light"
                />
                <NavLink
                    label="Talks"
                    leftSection={<IconMicrophone size={20} />}
                    active={isActive('/talks')}
                    onClick={() => navigate('/talks')}
                    variant="light"
                />
                <NavLink
                    label="Rooms"
                    leftSection={<IconDoor size={20} />}
                    active={isActive('/rooms')}
                    onClick={() => navigate('/rooms')}
                    variant="light"
                />
            </AppShell.Navbar>

            <AppShell.Main>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    );
}
