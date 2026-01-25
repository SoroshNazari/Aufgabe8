import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { Dashboard } from './Dashboard';
import { ConferencesService, TalksService, RoomsService } from '../../api';
import React from 'react';

vi.mock('../../api', () => ({
  ConferencesService: {
    getConferences: vi.fn(),
  },
  TalksService: {
    getTalksForConference: vi.fn(),
  },
  RoomsService: {
    getRooms: vi.fn(),
  },
}));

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

describe('Dashboard', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders dashboard', async () => {
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce([]);
    vi.mocked(RoomsService.getRooms).mockResolvedValueOnce([]);
    vi.mocked(TalksService.getTalksForConference).mockResolvedValueOnce([]);

    renderWithProviders(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText(/conferences/i)).toBeInTheDocument();
    });
  });

  it('displays conference count', async () => {
    const mockConferences = [
      { id: '1', name: 'Conf 1', startDate: '2026-01-01', endDate: '2026-01-01', logoUrl: '', primaryColor: '#000' },
      { id: '2', name: 'Conf 2', startDate: '2026-01-02', endDate: '2026-01-02', logoUrl: '', primaryColor: '#000' },
    ];

    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce(mockConferences);
    vi.mocked(RoomsService.getRooms).mockResolvedValueOnce([]);
    vi.mocked(TalksService.getTalksForConference).mockResolvedValueOnce([]);

    renderWithProviders(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText(/2/i)).toBeInTheDocument();
    });
  });
});
