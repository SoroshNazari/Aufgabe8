import { Badge, Button, Card, Container, Group, Text, Title, Stack, ThemeIcon, Divider, SimpleGrid, FileInput, Loader, Modal, Textarea, NumberInput, Select, ActionIcon, TextInput, Paper } from '@mantine/core';
import { IconClock, IconMapPin, IconUser, IconMessage, IconUpload, IconFile, IconDownload, IconCalendarEvent, IconEdit, IconTrash, IconPlayerPlay, IconMaximize, IconX } from '@tabler/icons-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { TalksService, RoomsService, ConferencesService } from '../../api';
import { useState, useEffect } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { DateTimePicker } from '@mantine/dates';

export function TalkDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [file, setFile] = useState<File | null>(null);
    const [uploadedFileUrl, setUploadedFileUrl] = useState<string | null>(null);
    const [uploadedFileBase64, setUploadedFileBase64] = useState<string | null>(null);
    const [feedbackOpened, { open: openFeedback, close: closeFeedback }] = useDisclosure(false);
    const [scheduleOpened, { open: openSchedule, close: closeSchedule }] = useDisclosure(false);
    const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
    const [presentationOpened, { open: openPresentation, close: closePresentation }] = useDisclosure(false);

    // Debug: Log when presentation modal opens and check if file exists
    useEffect(() => {
        if (presentationOpened) {
            console.log('=== Presentation Modal Debug ===');
            console.log('uploadedFileBase64 exists:', !!uploadedFileBase64);
            console.log('uploadedFileBase64 length:', uploadedFileBase64?.length || 0);
            if (uploadedFileBase64) {
                console.log('uploadedFileBase64 starts with:', uploadedFileBase64.substring(0, 50));
                console.log('Is valid data URL:', uploadedFileBase64.startsWith('data:'));
            } else {
                console.warn('No uploadedFileBase64 found! Checking sessionStorage...');
                const stored = sessionStorage.getItem(`slide_${id}`);
                console.log('Stored in sessionStorage:', !!stored);
                if (stored) {
                    console.log('Loading from sessionStorage...');
                    setUploadedFileBase64(stored);
                }
            }
        }
    }, [presentationOpened, uploadedFileBase64, id]);

    // Get current user role from auth token
    const getCurrentUserRole = () => {
        const token = localStorage.getItem('auth_token');
        if (!token) return null;

        try {
            // Decode Basic Auth: "Basic base64(username:password)"
            const base64Credentials = token.replace('Basic ', '');
            const credentials = atob(base64Credentials);
            const username = credentials.split(':')[0];
            return username; // Returns 'admin', 'speaker', or 'attendee'
        } catch {
            return null;
        }
    };

    const userRole = getCurrentUserRole();
    const isAttendee = userRole === 'attendee';
    const isAdmin = userRole === 'admin';
    const isSpeaker = userRole === 'speaker';
    const canEditOrDelete = isAdmin || isSpeaker;

    const { data: talk, isLoading } = useQuery({
        queryKey: ['talk', id],
        queryFn: () => TalksService.getTalkDetails(id!),
        enabled: !!id
    });

    // Fetch conferences to get primary color
    const { data: conferences } = useQuery({
        queryKey: ['conferences'],
        queryFn: () => ConferencesService.getConferences()
    });

    // Get conference for this talk to access primaryColor
    const conference = conferences?.find(c => c.id === (talk as any)?.conferenceId);
    const primaryColor = conference?.primaryColor || '#228be6';

    // Fetch rooms for scheduling
    const { data: rooms } = useQuery({
        queryKey: ['rooms'],
        queryFn: () => RoomsService.getRooms(),
        enabled: isAdmin
    });

    const feedbackForm = useForm({
        initialValues: {
            rating: 5,
            comment: ''
        },
        validate: {
            rating: (val) => (val < 1 || val > 5 ? 'Rating must be between 1 and 5' : null)
        }
    });

    const scheduleForm = useForm({
        initialValues: {
            roomId: '',
            startTime: new Date()
        }
    });

    const editForm = useForm({
        initialValues: {
            title: '',
            description: '',
            speakerId: '',
            speakerName: '',
            durationMinutes: 45
        }
    });

    // Initialize edit form when talk data is loaded
    useEffect(() => {
        if (talk) {
            editForm.setValues({
                title: talk.title,
                description: (talk as any).description || '',
                speakerId: '00000000-0000-0000-0000-000000000000', // Placeholder - would need speakerId from API
                speakerName: talk.speakerName || '',
                durationMinutes: 45 // Would need duration from API
            });
        }
    }, [talk]);


    // Fetch Feedbacks
    const { data: feedbacks, isLoading: feedbacksLoading } = useQuery({
        queryKey: ['feedbacks', id],
        queryFn: async () => {
            try {
                const result = await TalksService.getFeedbacks(id!);
                console.log('Feedbacks loaded from API:', result);
                return result;
            } catch (error) {
                console.error('Error loading feedbacks:', error);
                return [];
            }
        },
        enabled: !!id,
        refetchOnWindowFocus: true,
        refetchOnMount: true
    });

    // Calculate average rating from feedbacks (only valid ratings 1-5)
    const avgFeedbackRating = feedbacks && feedbacks.length > 0
        ? (() => {
            const validFeedbacks = feedbacks.filter(f => {
                const rating = typeof f.rating === 'number' ? f.rating : Number(f.rating);
                return !isNaN(rating) && rating >= 1 && rating <= 5;
            });
            
            if (validFeedbacks.length === 0) {
                console.log('No valid feedbacks found. All feedbacks:', feedbacks);
                return 0;
            }
            
            const sum = validFeedbacks.reduce((sum, f) => {
                const rating = typeof f.rating === 'number' ? f.rating : Number(f.rating);
                return sum + rating;
            }, 0);
            
            const avg = sum / validFeedbacks.length;
            console.log('Feedbacks:', feedbacks);
            console.log('Valid feedbacks:', validFeedbacks);
            console.log('Sum:', sum, 'Count:', validFeedbacks.length, 'Avg:', avg);
            return avg;
        })()
        : (() => {
            console.log('No feedbacks available. feedbacks:', feedbacks);
            return 0;
        })();

    // Feedback Mutation
    const feedbackMutation = useMutation({
        mutationFn: (values: { rating: number; comment: string }) => {
            console.log('Submitting feedback with rating:', values.rating);
            return TalksService.giveFeedback(id!, { rating: values.rating, comment: values.comment });
        },
        onSuccess: async () => {
            console.log('Feedback submitted successfully, reloading feedbacks...');
            alert('Feedback submitted!');
            feedbackForm.reset();
            closeFeedback();
            // Invalidate and refetch queries
            await queryClient.invalidateQueries({ queryKey: ['talk', id] });
            await queryClient.invalidateQueries({ queryKey: ['feedbacks', id] });
            // Force immediate refetch
            await queryClient.refetchQueries({ queryKey: ['feedbacks', id] });
            console.log('Feedbacks should be reloaded now');
        },
        onError: (err: any) => {
            console.error('Feedback submission error:', err);
            alert('Feedback failed: ' + (err.body?.message || err.message || 'Please login as ATTENDEE'));
        }
    });

    // Schedule Mutation
    const scheduleMutation = useMutation({
        mutationFn: (values: { roomId: string; startTime: Date | null }) => {
            if (!values.startTime) {
                throw new Error('Start time is required');
            }
            const startTimeDate = values.startTime instanceof Date ? values.startTime : new Date(values.startTime);
            return TalksService.scheduleTalk(id!, {
                roomId: values.roomId,
                startTime: startTimeDate.toISOString()
            });
        },
        onSuccess: () => {
            alert('Talk scheduled!');
            scheduleForm.reset();
            closeSchedule();
            queryClient.invalidateQueries({ queryKey: ['talk', id] });
        },
        onError: (err: any) => {
            alert('Schedule failed: ' + (err.body?.message || err.message));
        }
    });

    // Upload Mutation
    const uploadMutation = useMutation({
                        mutationFn: async (file: File) => {
            console.log('Uploading file:', file.name, 'Size:', file.size, 'Type:', file.type);
            // Read file as base64 for storage and display
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = async () => {
                    if (reader.result) {
                        const base64Data = reader.result as string;
                        console.log('File read as base64, length:', base64Data.length);
                        setUploadedFileBase64(base64Data);
                        sessionStorage.setItem(`slide_${id}`, base64Data);
                        
                        // Also create blob URL for download
                        try {
                            const byteCharacters = atob(base64Data.split(',')[1]);
                            const byteNumbers = new Array(byteCharacters.length);
                            for (let i = 0; i < byteCharacters.length; i++) {
                                byteNumbers[i] = byteCharacters.charCodeAt(i);
                            }
                            const byteArray = new Uint8Array(byteNumbers);
                            const blob = new Blob([byteArray], { type: 'application/pdf' });
                            const blobUrl = URL.createObjectURL(blob);
                            setUploadedFileUrl(blobUrl);
                            console.log('Blob URL created for download:', blobUrl);
                        } catch (error) {
                            console.error('Error creating blob URL:', error);
                        }
                        
                        // Upload to backend
                        try {
                            const result = await TalksService.uploadSlides(id!, { file });
                            console.log('Upload successful');
                            resolve(result);
                        } catch (error) {
                            console.error('Backend upload failed:', error);
                            reject(error);
                        }
                    } else {
                        reject(new Error('Failed to read file'));
                    }
                };
                reader.onerror = () => {
                    console.error('FileReader error');
                    reject(new Error('File read error'));
                };
                reader.readAsDataURL(file);
            });
        },
        onSuccess: () => {
            alert('Slides uploaded!');
            setFile(null);
            queryClient.invalidateQueries({ queryKey: ['talk', id] });
        },
        onError: (err: any) => {
            console.error(err);
            alert('Upload failed: ' + (err.body?.message || err.message));
            setUploadedFileUrl(null);
            setUploadedFileBase64(null);
        }
    });

    // Load stored file on mount
    useEffect(() => {
        if (id) {
            const storedFile = sessionStorage.getItem(`slide_${id}`);
            if (storedFile) {
                console.log('Loading stored file from sessionStorage, length:', storedFile.length);
                setUploadedFileBase64(storedFile);
                // Convert base64 back to blob URL for download
                try {
                    const byteCharacters = atob(storedFile.split(',')[1]);
                    const byteNumbers = new Array(byteCharacters.length);
                    for (let i = 0; i < byteCharacters.length; i++) {
                        byteNumbers[i] = byteCharacters.charCodeAt(i);
                    }
                    const byteArray = new Uint8Array(byteNumbers);
                    const blob = new Blob([byteArray], { type: 'application/pdf' });
                    const blobUrl = URL.createObjectURL(blob);
                    setUploadedFileUrl(blobUrl);
                    console.log('Blob URL created:', blobUrl);
                } catch (error) {
                    console.error('Error loading stored file:', error);
                }
            } else {
                console.log('No stored file found in sessionStorage for talk:', id);
            }
        }
        
        // Cleanup blob URLs on unmount
        return () => {
            if (uploadedFileUrl && uploadedFileUrl.startsWith('blob:')) {
                URL.revokeObjectURL(uploadedFileUrl);
            }
        };
    }, [id]);

    // Update Mutation
    const updateMutation = useMutation({
        mutationFn: (values: typeof editForm.values) => TalksService.updateTalk(id!, {
            title: values.title,
            description: values.description,
            speakerId: values.speakerId,
            speakerName: values.speakerName,
            durationMinutes: values.durationMinutes
        }),
        onSuccess: () => {
            alert('Talk updated successfully!');
            closeEdit();
            queryClient.invalidateQueries({ queryKey: ['talk', id] });
            queryClient.invalidateQueries({ queryKey: ['talks'] });
        },
        onError: (err: any) => {
            alert('Update failed: ' + (err.body?.message || err.message || 'Please login as ADMIN or SPEAKER'));
        }
    });

    // Delete Mutation
    const deleteMutation = useMutation({
        mutationFn: () => TalksService.deleteTalk(id!),
        onSuccess: () => {
            alert('Talk deleted successfully!');
            queryClient.invalidateQueries({ queryKey: ['talks'] });
            navigate('/talks');
        },
        onError: (err: any) => {
            alert('Delete failed: ' + (err.body?.message || err.message || 'Please login as ADMIN'));
        }
    });

    if (isLoading || !talk) return <Container py="xl"><Text>Loading details...</Text></Container>;

    return (
        <Container size="md" py="xl">
            {/* Header Section */}
            <Group justify="space-between" align="flex-start" mb="lg" style={{ borderLeft: `4px solid ${primaryColor}`, paddingLeft: '1rem' }}>
                <div>
                    <Group justify="space-between" align="center" mb="sm">
                        <Badge 
                            size="lg" 
                            color={talk.status === 'ACCEPTED' ? 'green' : 'blue'}
                            style={{ 
                                backgroundColor: talk.status === 'ACCEPTED' ? primaryColor : undefined 
                            }}
                        >
                            {talk.status}
                        </Badge>
                        {canEditOrDelete && (
                            <Group gap="xs">
                                <ActionIcon 
                                    variant="subtle" 
                                    onClick={openEdit}
                                    style={{ color: primaryColor }}
                                >
                                    <IconEdit size={18} />
                                </ActionIcon>
                                {isAdmin && (
                                    <ActionIcon variant="subtle" color="red" onClick={() => {
                                        if (confirm('Are you sure you want to delete this talk?')) {
                                            deleteMutation.mutate();
                                        }
                                    }}>
                                        <IconTrash size={18} />
                                    </ActionIcon>
                                )}
                            </Group>
                        )}
                    </Group>
                    <Title order={1}>{talk.title}</Title>
                    <Group mt="md">
                        <Group gap="xs">
                            <ThemeIcon variant="light" color="gray"><IconUser size={16} /></ThemeIcon>
                            <Text fw={500}>{talk.speakerName}</Text>
                        </Group>
                        <Divider orientation="vertical" />
                        <Group gap="xs">
                            <ThemeIcon variant="light" color="gray"><IconClock size={16} /></ThemeIcon>
                            <Text size="sm">{talk.startTime ? new Date(talk.startTime).toLocaleString() : 'Not scheduled'}</Text>
                        </Group>
                        <Divider orientation="vertical" />
                        <Group gap="xs">
                            <ThemeIcon variant="light" color="gray"><IconMapPin size={16} /></ThemeIcon>
                            <Text size="sm">{talk.roomName || 'Room not assigned'}</Text>
                        </Group>
                    </Group>
                </div>

                <Stack gap="xs">
                    {/* Rating Score */}
                    <Card withBorder radius="md" p="sm" ta="center">
                        <Text size="xs" tt="uppercase" fw={700} c="dimmed">Rating</Text>
                        {feedbacksLoading ? (
                            <Text size="xl" fw={900} c="dimmed">Loading...</Text>
                        ) : (
                            <>
                                <Text size="xl" fw={900} c="yellow">
                                    {feedbacks && feedbacks.length > 0 && avgFeedbackRating > 0 
                                        ? avgFeedbackRating.toFixed(1) 
                                        : 'N/A'}
                                </Text>
                                <Text size="xs" c="dimmed">/ 5.0</Text>
                                {feedbacks && feedbacks.length > 0 && (
                                    <Text size="xs" c="dimmed" mt={4}>
                                        {feedbacks.length} {feedbacks.length === 1 ? 'review' : 'reviews'}
                                    </Text>
                                )}
                            </>
                        )}
                    </Card>

                    {/* Schedule Button for ADMIN */}
                    {isAdmin && (
                        <Button
                            leftSection={<IconCalendarEvent size={16} />}
                            variant="light"
                            onClick={openSchedule}
                            style={{ 
                                backgroundColor: `${primaryColor}20`,
                                color: primaryColor,
                                borderColor: `${primaryColor}40`
                            }}
                        >
                            Schedule Talk
                        </Button>
                    )}
                </Stack>
            </Group>

            <Divider my="xl" />

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
                {/* Description */}
                <Stack>
                    <Title order={3}>About this Talk</Title>
                    <Text size="lg" lh={1.6}>
                        {(talk as any).description || 'No description provided.'}
                    </Text>

                    {/* Slides Section - View for all, Upload only for Speaker and Admin */}
                    <Card withBorder mt="xl" radius="md" bg="gray.0">
                        <Group justify="space-between" mb="xs">
                            <Group>
                                <ThemeIcon size="lg" color="red" variant="light"><IconUpload size={20} /></ThemeIcon>
                                <div>
                                    <Text fw={600}>Presentation Slides</Text>
                                    <Text size="xs" c="dimmed">PDF, max 10MB</Text>
                                </div>
                            </Group>
                        </Group>

                        {uploadedFileBase64 ? (
                            <Stack mt="md" gap="sm">
                                <Group>
                                    <IconFile size={24} color="gray" />
                                    <Text size="sm" style={{ flex: 1 }}>
                                        Presentation ready
                                    </Text>
                                </Group>
                                <Group>
                                    <Button
                                        variant="filled"
                                        leftSection={<IconPlayerPlay size={16} />}
                                        onClick={() => {
                                            if (uploadedFileBase64) {
                                                openPresentation();
                                            } else {
                                                alert('Please upload a PDF file first');
                                            }
                                        }}
                                        style={{ 
                                            backgroundColor: primaryColor,
                                            color: 'white'
                                        }}
                                    >
                                        View Presentation
                                    </Button>
                                    {uploadedFileUrl && (
                                        <Button
                                            component="a"
                                            href={uploadedFileUrl}
                                            download="presentation.pdf"
                                            variant="light"
                                            leftSection={<IconDownload size={16} />}
                                        >
                                            Download
                                        </Button>
                                    )}
                                </Group>
                            </Stack>
                        ) : (
                            // Upload only for Speaker and Admin
                            (isSpeaker || isAdmin) && (
                                <Stack mt="md">
                                    <FileInput
                                        placeholder="Select Slides (PDF, PPT, PPTX)"
                                        accept=".pdf,.ppt,.pptx"
                                        value={file}
                                        onChange={setFile}
                                        leftSection={<IconFile size={16} />}
                                    />
                                    <Button
                                        disabled={!file}
                                        loading={uploadMutation.isPending}
                                        onClick={() => file && uploadMutation.mutate(file)}
                                        style={{ 
                                            backgroundColor: primaryColor,
                                            color: 'white'
                                        }}
                                    >
                                        Upload Slides
                                    </Button>
                                </Stack>
                            )
                        )}
                    </Card>
                </Stack>

                {/* Interaction / Sidebar */}
                <Stack gap="lg">
                    {/* Feedback Display - For all users */}
                    {feedbacks && feedbacks.length > 0 && (
                        <Card withBorder radius="md">
                            <Title order={4} mb="md">Reviews ({feedbacks.length})</Title>
                            <Stack gap="md">
                                {feedbacks.map((feedback) => (
                                    <Card key={feedback.id} withBorder p="sm" radius="md" bg="gray.0">
                                        <Group justify="space-between" mb="xs">
                                            <Group gap="xs">
                                                {[...Array(5)].map((_, i) => (
                                                    <Text
                                                        key={i}
                                                        size="sm"
                                                        c={i < feedback.rating ? 'yellow' : 'gray'}
                                                    >
                                                        ★
                                                    </Text>
                                                ))}
                                            </Group>
                                            <Text size="xs" c="dimmed">
                                                Rating: {feedback.rating}/5
                                            </Text>
                                        </Group>
                                        {feedback.comment && (
                                            <Text size="sm" mt="xs">
                                                {feedback.comment}
                                            </Text>
                                        )}
                                    </Card>
                                ))}
                            </Stack>
                        </Card>
                    )}

                    {isAttendee && (
                        <Card withBorder radius="md" title="Feedback">
                            <Title order={4} mb="md">Leave Feedback</Title>
                            <Text size="sm" mb="md">What did you think about this session?</Text>
                            {feedbacks && feedbacks.length > 0 && avgFeedbackRating > 0 && (
                                <Group gap="xs" align="center" mb="md">
                                    <Text size="sm" fw={500}>Average Rating:</Text>
                                    <Group gap={2}>
                                        {[...Array(5)].map((_, i) => (
                                            <Text
                                                key={i}
                                                size="sm"
                                                c={i < Math.round(avgFeedbackRating) ? 'yellow' : 'gray'}
                                            >
                                                ★
                                            </Text>
                                        ))}
                                    </Group>
                                    <Text size="sm" c="dimmed">
                                        ({avgFeedbackRating.toFixed(1)} / 5.0, {feedbacks.length} {feedbacks.length === 1 ? 'review' : 'reviews'})
                                    </Text>
                                </Group>
                            )}
                            <Button 
                                fullWidth 
                                leftSection={<IconMessage size={16} />} 
                                variant="light" 
                                onClick={openFeedback}
                                style={{ 
                                    backgroundColor: `${primaryColor}20`,
                                    color: primaryColor,
                                    borderColor: `${primaryColor}40`
                                }}
                            >
                                Write Review
                            </Button>
                        </Card>
                    )}
                </Stack>
            </SimpleGrid>

            {/* Feedback Modal */}
            {isAttendee && (
                <Modal opened={feedbackOpened} onClose={closeFeedback} title="Write Feedback">
                    <form onSubmit={feedbackForm.onSubmit((values) => feedbackMutation.mutate(values))}>
                        <Stack>
                            <div>
                                <Text size="sm" fw={500} mb="xs">Rating</Text>
                                <Text size="xs" c="dimmed" mb="sm">Click on a star to rate this talk (1-5)</Text>
                                <Group gap="xs">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <ActionIcon
                                            key={star}
                                            variant="transparent"
                                            size="xl"
                                            onClick={() => feedbackForm.setFieldValue('rating', star)}
                                            style={{
                                                cursor: 'pointer',
                                                fontSize: '2rem',
                                                color: star <= feedbackForm.values.rating ? '#FFD700' : '#ccc',
                                                transition: 'color 0.2s'
                                            }}
                                        >
                                            ★
                                        </ActionIcon>
                                    ))}
                                </Group>
                                <Text size="sm" mt="xs" c="dimmed">
                                    Selected: {feedbackForm.values.rating} / 5
                                </Text>
                                {feedbackForm.errors.rating && (
                                    <Text size="xs" c="red" mt="xs">{feedbackForm.errors.rating}</Text>
                                )}
                            </div>
                            <Textarea
                                label="Comment"
                                description="Share your thoughts about this talk"
                                placeholder="This talk was..."
                                minRows={4}
                                required
                                {...feedbackForm.getInputProps('comment')}
                            />
                            <Group justify="flex-end" mt="md">
                                <Button variant="default" onClick={closeFeedback}>Cancel</Button>
                                <Button 
                                    type="submit" 
                                    loading={feedbackMutation.isPending}
                                    style={{ 
                                        backgroundColor: primaryColor,
                                        color: 'white'
                                    }}
                                >
                                    Submit Feedback
                                </Button>
                            </Group>
                        </Stack>
                    </form>
                </Modal>
            )}

            {/* Schedule Modal */}
            {isAdmin && (
                <Modal opened={scheduleOpened} onClose={closeSchedule} title="Schedule Talk">
                    <form onSubmit={scheduleForm.onSubmit((values) => scheduleMutation.mutate(values))}>
                        <Stack>
                            <Select
                                label="Room"
                                description="Select a room for this talk"
                                placeholder="Choose room..."
                                data={rooms?.map(r => ({ value: r.id, label: `${r.name} (Capacity: ${r.capacity})` })) || []}
                                required
                                {...scheduleForm.getInputProps('roomId')}
                            />
                            <DateTimePicker
                                label="Start Time"
                                description="When should this talk start?"
                                placeholder="Pick date and time"
                                required
                                {...scheduleForm.getInputProps('startTime')}
                            />
                            <Group justify="flex-end" mt="md">
                                <Button variant="default" onClick={closeSchedule}>Cancel</Button>
                                <Button 
                                    type="submit" 
                                    loading={scheduleMutation.isPending}
                                    style={{ 
                                        backgroundColor: primaryColor,
                                        color: 'white'
                                    }}
                                >
                                    Schedule
                                </Button>
                            </Group>
                        </Stack>
                    </form>
                </Modal>
            )}

            {/* Edit Modal */}
            {canEditOrDelete && (
                <Modal opened={editOpened} onClose={closeEdit} title="Edit Talk">
                    <form onSubmit={editForm.onSubmit((values) => updateMutation.mutate(values))}>
                        <Stack>
                            <TextInput
                                label="Talk Title"
                                placeholder="e.g. Advanced Patterns in React"
                                required
                                {...editForm.getInputProps('title')}
                            />
                            <Textarea
                                label="Description"
                                placeholder="What is your talk about?"
                                minRows={4}
                                {...editForm.getInputProps('description')}
                            />
                            <NumberInput
                                label="Duration (minutes)"
                                min={1}
                                required
                                {...editForm.getInputProps('durationMinutes')}
                            />
                            <TextInput
                                label="Speaker Name"
                                placeholder="e.g. John Doe"
                                required
                                {...editForm.getInputProps('speakerName')}
                            />
                            <TextInput
                                label="Speaker ID (UUID)"
                                description="Enter Speaker UUID"
                                placeholder="UUID..."
                                required
                                {...editForm.getInputProps('speakerId')}
                            />
                            <Group justify="flex-end" mt="md">
                                <Button variant="default" onClick={closeEdit}>Cancel</Button>
                                <Button 
                                    type="submit" 
                                    loading={updateMutation.isPending}
                                    style={{ 
                                        backgroundColor: primaryColor,
                                        color: 'white'
                                    }}
                                >
                                    Save Changes
                                </Button>
                            </Group>
                        </Stack>
                    </form>
                </Modal>
            )}

            {/* Presentation Viewer Modal */}
            <Modal
                opened={presentationOpened}
                onClose={closePresentation}
                    title={
                        <Group justify="space-between" style={{ width: '100%' }}>
                            <Text fw={600}>Presentation: {talk.title}</Text>
                            <ActionIcon variant="subtle" onClick={closePresentation}>
                                <IconX size={18} />
                            </ActionIcon>
                        </Group>
                    }
                size="xl"
                fullScreen
                styles={{
                    body: { padding: 0, height: 'calc(100vh - 60px)' },
                    content: { height: '100vh' }
                }}
            >
                <Paper p="md" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Stack gap="md" style={{ height: '100%' }}>
                        <Group justify="space-between" p="sm" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
                            <Text size="sm" c="dimmed">Use arrow keys or scroll to navigate</Text>
                            {uploadedFileUrl && (
                                <Button
                                    component="a"
                                    href={uploadedFileUrl}
                                    download="presentation.pdf"
                                    variant="light"
                                    size="xs"
                                    leftSection={<IconDownload size={14} />}
                                >
                                    Download PDF
                                </Button>
                            )}
                        </Group>
                        <div style={{ flex: 1, overflow: 'hidden', border: '1px solid var(--mantine-color-gray-3)', borderRadius: 'var(--mantine-radius-md)', backgroundColor: '#f5f5f5', minHeight: '500px', position: 'relative' }}>
                            {uploadedFileBase64 ? (
                                <>
                                    <iframe
                                        src={uploadedFileBase64}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            border: 'none',
                                            borderRadius: 'var(--mantine-radius-md)',
                                            minHeight: '500px'
                                        }}
                                        title="Presentation Slides"
                                        onLoad={() => {
                                            console.log('PDF iframe loaded successfully');
                                        }}
                                        onError={(e) => {
                                            console.error('PDF iframe error:', e);
                                        }}
                                    />
                                    {/* Fallback overlay if PDF doesn't load */}
                                    <div 
                                        style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            zIndex: 10,
                                            display: 'none' // Hidden by default, show if needed
                                        }}
                                        id="pdf-fallback-overlay"
                                    >
                                        <Stack align="center" gap="md">
                                            <Text c="dimmed">PDF cannot be displayed inline</Text>
                                            <Button
                                                component="a"
                                                href={uploadedFileBase64}
                                                target="_blank"
                                                variant="light"
                                                leftSection={<IconMaximize size={16} />}
                                            >
                                                Open PDF in New Tab
                                            </Button>
                                        </Stack>
                                    </div>
                                </>
                            ) : (
                                <Stack align="center" justify="center" h="100%" p="xl">
                                    <IconFile size={48} color="gray" />
                                    <Text c="dimmed" size="lg" mt="md">No slides uploaded yet</Text>
                                    <Text c="dimmed" size="sm" mt="xs">Please upload a PDF file to view the presentation</Text>
                                </Stack>
                            )}
                        </div>
                        <Group justify="center" p="sm" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
                            <Text size="xs" c="dimmed">
                                {uploadedFileUrl ? 'Tip: Click "Fullscreen" for a better presentation experience' : 'Upload a PDF file to view the presentation'}
                            </Text>
                        </Group>
                    </Stack>
                </Paper>
            </Modal>
        </Container>
    );
}
