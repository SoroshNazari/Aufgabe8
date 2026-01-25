import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { ConferenceList } from './ConferenceList';
import { ConferencesService } from '../../api';
import type { ConferenceDTO } from '../../api/models/ConferenceDTO';
import React from 'react';

vi.mock('../../api', () => ({
  ConferencesService: {
    getConferences: vi.fn(),
    deleteConference: vi.fn(),
  },
}));

const mockConferences = [
  {
    id: '1',
    name: 'Java Conference 2026',
    startDate: '2026-06-01',
    endDate: '2026-06-03',
    logoUrl: '',
    primaryColor: '#3f51b5',
  },
  {
    id: '2',
    name: 'Spring Boot Summit',
    startDate: '2025-12-01',
    endDate: '2025-12-01',
    logoUrl: '',
    primaryColor: '#e91e63',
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

describe('ConferenceList', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders conference list', async () => {
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce(mockConferences as ConferenceDTO[]);

    renderWithProviders(<ConferenceList />);

    await waitFor(() => {
      expect(screen.getByText('Conferences')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Java Conference 2026')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Spring Boot Summit')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    vi.mocked(ConferencesService.getConferences).mockImplementation(
      () => new Promise<ConferenceDTO[]>(() => {}) // Never resolves
    );

    renderWithProviders(<ConferenceList />);
    expect(screen.getByText('Conferences')).toBeInTheDocument();
  });

  it('filters conferences by search', async () => {
    const user = userEvent.setup();
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce(mockConferences);

    renderWithProviders(<ConferenceList />);

    await waitFor(() => {
      expect(screen.getByText('Java Conference 2026')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search/i);
    await user.type(searchInput, 'Java');

    await waitFor(() => {
      expect(screen.getByText('Java Conference 2026')).toBeInTheDocument();
      expect(screen.queryByText('Spring Boot Summit')).not.toBeInTheDocument();
    });
  });

  it('shows create button for admin', async () => {
    localStorage.setItem('auth_token', 'Basic YWRtaW46YWRtaW4='); // admin:admin
    vi.mocked(ConferencesService.getConferences).mockResolvedValueOnce(mockConferences);

    renderWithProviders(<ConferenceList />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument();
    });
  });
});
