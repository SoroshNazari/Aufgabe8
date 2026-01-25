import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { RoomList } from './RoomList';
import { RoomsService } from '../../api';

vi.mock('../../api', () => ({
  RoomsService: {
    getRooms: vi.fn(),
  },
}));

const mockRooms = [
  { id: '1', name: 'Room A', capacity: 50 },
  { id: '2', name: 'Room B', capacity: 100 },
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

describe('RoomList', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders room list', async () => {
    vi.mocked(RoomsService.getRooms).mockResolvedValueOnce(mockRooms);

    renderWithProviders(<RoomList />);

    await waitFor(() => {
      expect(screen.getByText('Rooms')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Room A')).toBeInTheDocument();
    });
    
    expect(screen.getByText('Room B')).toBeInTheDocument();
  });

  it('displays room capacity', async () => {
    vi.mocked(RoomsService.getRooms).mockResolvedValueOnce(mockRooms);

    renderWithProviders(<RoomList />);

    await waitFor(() => {
      expect(screen.getByText('Rooms')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.getByText('Room A')).toBeInTheDocument();
    });

    // Capacity is displayed in the table
    await waitFor(() => {
      const capacity50 = screen.queryAllByText('50');
      const capacity100 = screen.queryAllByText('100');
      expect(capacity50.length).toBeGreaterThan(0);
      expect(capacity100.length).toBeGreaterThan(0);
    });
  });
});
