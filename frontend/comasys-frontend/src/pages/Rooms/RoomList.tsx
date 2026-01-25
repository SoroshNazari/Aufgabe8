import { Button, Card, Container, Group, Modal, NumberInput, SimpleGrid, Text, TextInput, Title, ActionIcon, Table } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus, IconDoor, IconUsers, IconTrash } from '@tabler/icons-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RoomsService } from '../../api';

export function RoomList() {
    const [opened, { open, close }] = useDisclosure(false);
    const queryClient = useQueryClient();

    // Fetch Rooms
    const { data: rooms, isLoading } = useQuery({
        queryKey: ['rooms'],
        queryFn: () => RoomsService.getRooms(),
    });

    // Create Room Mutation
    const createMutation = useMutation({
        mutationFn: (values: { name: string; capacity: number }) => RoomsService.createRoom(values),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['rooms'] });
            close();
            form.reset();
        },
    });

    // Delete Mutation
    const deleteMutation = useMutation({
        mutationFn: (id: string) => RoomsService.deleteRoom(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['rooms'] });
        }
    });

    const form = useForm({
        initialValues: {
            name: '',
            capacity: 50,
        },
        validate: {
            name: (value) => (value.length < 2 ? 'Name too short' : null),
            capacity: (value) => (value < 1 ? 'Capacity must be positive' : null),
        },
    });

    const handleSubmit = (values: typeof form.values) => {
        createMutation.mutate(values);
    };

    const rows = rooms?.map((room) => (
        <Table.Tr key={room.id}>
            <Table.Td>{room.name}</Table.Td>
            <Table.Td>{room.capacity}</Table.Td>
            <Table.Td>
                <Group gap="xs">
                    <ActionIcon variant="subtle" color="red" onClick={() => { if (confirm('Delete room?')) deleteMutation.mutate(room.id) }}>
                        <IconTrash size={16} />
                    </ActionIcon>
                </Group>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <Container fluid>
            <Group justify="space-between" mb="xl">
                <div>
                    <Title order={2}>Rooms</Title>
                    <Text c="dimmed" size="sm">Manage facility rooms and capacities</Text>
                </div>
                <Button leftSection={<IconPlus size={16} />} onClick={open}>
                    Add Room
                </Button>
            </Group>

            {/* Stats Cards (Mocked Data for now) */}
            <SimpleGrid cols={{ base: 1, sm: 3 }} mb="xl">
                <Card withBorder padding="lg" radius="md">
                    <Group justify="space-between" mb="xs">
                        <Text size="xs" c="dimmed" fw={700} tt="uppercase">Total Rooms</Text>
                        <IconDoor size={20} color="gray" />
                    </Group>
                    <Text size="xl" fw={700}>{rooms?.length || 0}</Text>
                </Card>
                <Card withBorder padding="lg" radius="md">
                    <Group justify="space-between" mb="xs">
                        <Text size="xs" c="dimmed" fw={700} tt="uppercase">Total Capacity</Text>
                        <IconUsers size={20} color="gray" />
                    </Group>
                    <Text size="xl" fw={700}>{rooms?.reduce((acc, r) => acc + r.capacity, 0) || 0}</Text>
                </Card>
            </SimpleGrid>

            {/* Rooms Table */}
            <Card withBorder radius="md">
                <Table verticalSpacing="sm">
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th>Room Name</Table.Th>
                            <Table.Th>Capacity</Table.Th>
                            <Table.Th w={100}>Actions</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>{rows}</Table.Tbody>
                </Table>
                {(!rooms || rooms.length === 0) && !isLoading && (
                    <Text c="dimmed" ta="center" py="xl">No rooms found. Create one!</Text>
                )}
            </Card>

            {/* Create Modal */}
            <Modal opened={opened} onClose={close} title="Add New Room">
                <form onSubmit={form.onSubmit(handleSubmit)}>
                    <TextInput
                        label="Room Name"
                        placeholder="e.g. Main Hall"
                        data-autofocus
                        mb="md"
                        required
                        {...form.getInputProps('name')}
                    />
                    <NumberInput
                        label="Capacity"
                        placeholder="50"
                        min={1}
                        mb="xl"
                        required
                        {...form.getInputProps('capacity')}
                    />
                    <Group justify="flex-end">
                        <Button variant="default" onClick={close}>Cancel</Button>
                        <Button type="submit" loading={createMutation.isPending}>Create Room</Button>
                    </Group>
                </form>
            </Modal>

        </Container>
    );
}
