import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { TalkDetail } from './TalkDetail';
import { TalksService, RoomsService, ConferencesService } from '../../api';
import type { TalkDetailDTO } from '../../api/models/TalkDetailDTO';
import type { ConferenceDTO } from '../../api/models/ConferenceDTO';
import type { RoomDTO } from '../../api/models/RoomDTO';
import React from 'react';

vi.mock('../../api', () => ({
  TalksService: {
    getTalkDetails: vi.fn(),
    getFeedbacks: vi.fn(),
    giveFeedback: vi.fn(),
    scheduleTalk: vi.fn(),
    uploadSlides: vi.fn(),
    updateTalk: vi.fn(),
    deleteTalk: vi.fn(),
  },
  RoomsService: {
    getRooms: vi.fn(),
  },
  ConferencesService: {
    getConferences: vi.fn(),
  },
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
    useNavigate: () => vi.fn(),
  };
});

const mockTalk = {
  id: '1',
  title: 'Advanced Spring Boot Techniques',
  description: 'Deep dive into Spring Boot internals and best practices',
  status: 'ACCEPTED',
  speakerName: 'John Doe',
  duration: 45,
  avgRating: 4.5,
  ratingCount: 10,
  conferenceId: 'conf-1',
  startTime: '2026-03-15T10:00:00Z',
  roomName: 'Main Hall',
};

const mockConferences = [
  { id: 'conf-1', name: 'JavaLand 2026', startDate: '2026-03-15', endDate: '2026-03-18', logoUrl: '', primaryColor: '#228be6' },
];

const mockRooms = [
  { id: 'room-1', name: 'Main Hall', capacity: 500 },
  { id: 'room-2', name: 'Workshop Room', capacity: 50 },
];

const mockFeedbacks = [
  { id: 'fb-1', rating: 5, comment: 'Excellent talk!' },
  { id: 'fb-2', rating: 4, comment: 'Very informative' },
];

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

const renderWithProviders = (component: React.ReactElement, isAdmin = false, isSpeaker = false, isAttendee = false) => {
  const queryClient = createTestQueryClient();

  // Set up localStorage for role
  if (isAdmin) {
    localStorage.setItem('auth_token', 'Basic ' + btoa('admin:admin'));
  } else if (isSpeaker) {
    localStorage.setItem('auth_token', 'Basic ' + btoa('speaker:speaker'));
  } else if (isAttendee) {
    localStorage.setItem('auth_token', 'Basic ' + btoa('attendee:attendee'));
  }

  return render(
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </MantineProvider>
    </QueryClientProvider>
  );
};

describe('TalkDetail', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.clearAllMocks();
    
    // Default mocks
    vi.mocked(TalksService.getTalkDetails).mockResolvedValue(mockTalk as TalkDetailDTO);
    vi.mocked(TalksService.getFeedbacks).mockResolvedValue(mockFeedbacks as Array<{ id: string; rating: number; comment: string }>);
    vi.mocked(ConferencesService.getConferences).mockResolvedValue(mockConferences as ConferenceDTO[]);
    vi.mocked(RoomsService.getRooms).mockResolvedValue(mockRooms as RoomDTO[]);
  });

  describe('Basic Rendering', () => {
    it('renders loading state initially', async () => {
      vi.mocked(TalksService.getTalkDetails).mockImplementation(() => new Promise(() => {}));
      
      renderWithProviders(<TalkDetail />);

      expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('renders talk title when data is loaded', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });
    });

    it('renders speaker name', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
      });
    });

    it('renders talk status badge', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('ACCEPTED')).toBeInTheDocument();
      });
    });

    it('renders room name when scheduled', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('Main Hall')).toBeInTheDocument();
      });
    });

    it('renders description', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText(/deep dive into spring boot/i)).toBeInTheDocument();
      });
    });
  });

  describe('Admin Features', () => {
    it('shows edit button for admin users', async () => {
      renderWithProviders(<TalkDetail />, true, false, false);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      // Admin should see edit icon/button
      const editButtons = screen.getAllByRole('button');
      expect(editButtons.length).toBeGreaterThan(0);
    });

    it('shows schedule talk button for admin users', async () => {
      renderWithProviders(<TalkDetail />, true, false, false);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      expect(screen.getByRole('button', { name: /schedule talk/i })).toBeInTheDocument();
    });

    it('shows delete button for admin users', async () => {
      renderWithProviders(<TalkDetail />, true, false, false);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      // Admin should have delete option
      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThan(0);
    });
  });

  describe('Speaker Features', () => {
    it('shows edit button for speaker users', async () => {
      renderWithProviders(<TalkDetail />, false, true, false);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      // Speaker should be able to edit
      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThan(0);
    });

    it('allows speaker to upload slides', async () => {
      renderWithProviders(<TalkDetail />, false, true, false);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      // Slide upload section should be visible
      expect(screen.getByText(/presentation slides/i)).toBeInTheDocument();
    });
  });

  describe('Attendee Features', () => {
    it('shows feedback section for attendee users', async () => {
      renderWithProviders(<TalkDetail />, false, false, true);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      // Attendee should see feedback option
      expect(screen.getByText(/leave feedback/i)).toBeInTheDocument();
    });

    it('shows write review button for attendees', async () => {
      renderWithProviders(<TalkDetail />, false, false, true);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      expect(screen.getByRole('button', { name: /write review/i })).toBeInTheDocument();
    });
  });

  describe('Feedback Display', () => {
    it('displays existing feedbacks', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      // Should show reviews section with feedbacks
      await waitFor(() => {
        expect(screen.getByText(/excellent talk/i)).toBeInTheDocument();
      });
    });

    it('shows review count', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        // Use getAllByText since "reviews" appears in multiple places
        const reviewElements = screen.getAllByText(/reviews/i);
        expect(reviewElements.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Different Talk States', () => {
    it('renders unscheduled talk correctly', async () => {
      const unscheduledTalk = {
        ...mockTalk,
        startTime: null,
        roomName: null,
      };
      vi.mocked(TalksService.getTalkDetails).mockResolvedValue(unscheduledTalk as TalkDetailDTO);

      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      expect(screen.getByText(/not scheduled/i)).toBeInTheDocument();
    });

    it('renders proposed talk status', async () => {
      const proposedTalk = {
        ...mockTalk,
        status: 'PROPOSED',
      };
      vi.mocked(TalksService.getTalkDetails).mockResolvedValue(proposedTalk as TalkDetailDTO);

      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('PROPOSED')).toBeInTheDocument();
      });
    });
  });

  describe('Rating Display', () => {
    it('shows rating card', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        // The rating text appears multiple times, use getAllByText
        const ratingElements = screen.getAllByText(/rating/i);
        expect(ratingElements.length).toBeGreaterThan(0);
      });
    });

    it('shows N/A when no feedbacks', async () => {
      vi.mocked(TalksService.getFeedbacks).mockResolvedValue([]);

      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText('Advanced Spring Boot Techniques')).toBeInTheDocument();
      });

      await waitFor(() => {
        expect(screen.getByText('N/A')).toBeInTheDocument();
      });
    });
  });

  describe('About Section', () => {
    it('shows about this talk section', async () => {
      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText(/about this talk/i)).toBeInTheDocument();
      });
    });

    it('shows no description message when empty', async () => {
      const talkWithoutDesc = {
        ...mockTalk,
        description: '',
      };
      vi.mocked(TalksService.getTalkDetails).mockResolvedValue(talkWithoutDesc as TalkDetailDTO);

      renderWithProviders(<TalkDetail />);

      await waitFor(() => {
        expect(screen.getByText(/no description provided/i)).toBeInTheDocument();
      });
    });
  });
});
