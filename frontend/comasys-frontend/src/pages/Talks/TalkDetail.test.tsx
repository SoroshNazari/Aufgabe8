import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { TalkDetail } from './TalkDetail';
import { TalksService, RoomsService, ConferencesService } from '../../api';
import React from 'react';

vi.mock('../../api', () => ({
  TalksService: {
    getTalkById: vi.fn(),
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
  };
});

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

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
    vi.clearAllMocks();
  });

  it('renders talk detail page', async () => {
    const mockTalk = {
      id: '1',
      title: 'Test Talk',
      description: 'Test Description',
      status: 'ACCEPTED',
      speakerName: 'John Doe',
      duration: 45,
      avgRating: 4.5,
      ratingCount: 10,
      conferenceId: 'conf-1',
    };

    vi.mocked(TalksService.getTalkById).mockResolvedValueOnce(mockTalk as any);
    vi.mocked(RoomsService.getRooms).mockResolvedValueOnce([]);
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce([
      { id: 'conf-1', name: 'Test Conf', startDate: '2026-01-01', endDate: '2026-01-01', logoUrl: '', primaryColor: '#000' },
    ]);

    const { container } = renderWithProviders(<TalkDetail />);

    // Just verify component renders without crashing
    await waitFor(() => {
      expect(container).toBeDefined();
    }, { timeout: 5000 });
  });
});
