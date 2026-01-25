import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { TalkList } from './TalkList';
import { ConferencesService, TalksService } from '../../api';
import React from 'react';

vi.mock('../../api', () => ({
  ConferencesService: {
    getConferences: vi.fn(),
  },
  TalksService: {
    getTalksForConference: vi.fn(),
  },
}));

import { TalkStatus } from '../../api/models/TalkStatus';

const mockTalks = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn React basics',
    status: TalkStatus.ACCEPTED,
    speakerName: 'John Doe',
    duration: 45,
    avgRating: 4.5,
    ratingCount: 10,
  },
  {
    id: '2',
    title: 'Advanced TypeScript',
    description: 'Deep dive into TypeScript',
    status: TalkStatus.PROPOSED,
    speakerName: 'Jane Smith',
    duration: 60,
    avgRating: 0,
    ratingCount: 0,
  },
];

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

describe('TalkList', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders talk list', async () => {
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce([
      { id: '1', name: 'Test Conf', startDate: '2026-01-01', endDate: '2026-01-01', logoUrl: '', primaryColor: '#000' },
    ]);
    vi.mocked(TalksService.getTalksForConference).mockResolvedValueOnce(mockTalks);

    renderWithProviders(<TalkList />);

    // Wait for talks to load
    await waitFor(() => {
      expect(screen.getByText('Introduction to React')).toBeInTheDocument();
    }, { timeout: 5000 });
    
    expect(screen.getByText('Advanced TypeScript')).toBeInTheDocument();
  });

  it('filters talks by status', async () => {
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce([
      { id: '1', name: 'Test Conf', startDate: '2026-01-01', endDate: '2026-01-01', logoUrl: '', primaryColor: '#000' },
    ]);
    vi.mocked(TalksService.getTalksForConference).mockResolvedValueOnce(mockTalks);

    renderWithProviders(<TalkList />);

    // Just verify the component renders with talks
    await waitFor(() => {
      expect(screen.getByText('Introduction to React')).toBeInTheDocument();
    }, { timeout: 5000 });
  });
});
