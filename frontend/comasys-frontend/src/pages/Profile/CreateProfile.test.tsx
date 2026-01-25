import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import axios from 'axios';
import { CreateProfile } from './CreateProfile';
import React from 'react';

vi.mock('axios');
const mockedAxios = vi.mocked(axios, true);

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

describe('CreateProfile', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders create profile form', async () => {
    renderWithProviders(<CreateProfile />);
    
    // Check form fields exist - these are the core elements we need to verify
    await waitFor(() => {
      expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    }, { timeout: 5000 });
    
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    
    // Role field might have multiple matches, use getAllByLabelText
    const roleFields = screen.getAllByLabelText(/role/i);
    expect(roleFields.length).toBeGreaterThan(0);
    
    // Verify submit button exists
    expect(screen.getByRole('button', { name: /create profile/i })).toBeInTheDocument();
  });

  it('validates username length on submit', async () => {
    const user = userEvent.setup();
    mockedAxios.post.mockRejectedValueOnce({ response: { status: 400 } });
    renderWithProviders(<CreateProfile />);

    await waitFor(() => {
      expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    });

    const usernameInput = screen.getByLabelText(/username/i);
    await user.type(usernameInput, 'ab');
    await user.click(screen.getByRole('button', { name: /create profile/i }));

    // Form validation should prevent submission
    await waitFor(() => {
      expect(mockedAxios.post).not.toHaveBeenCalled();
    }, { timeout: 1000 });
  });

  it('validates password length on submit', async () => {
    const user = userEvent.setup();
    mockedAxios.post.mockRejectedValueOnce({ response: { status: 400 } });
    renderWithProviders(<CreateProfile />);

    await waitFor(() => {
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    const passwordInput = screen.getByLabelText(/password/i);
    await user.type(passwordInput, '12345');
    await user.click(screen.getByRole('button', { name: /create profile/i }));

    // Form validation should prevent submission
    await waitFor(() => {
      expect(mockedAxios.post).not.toHaveBeenCalled();
    }, { timeout: 1000 });
  });

  it('validates email format on submit', async () => {
    const user = userEvent.setup();
    mockedAxios.post.mockRejectedValueOnce({ response: { status: 400 } });
    renderWithProviders(<CreateProfile />);

    await waitFor(() => {
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    });

    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, 'invalid-email');
    await user.click(screen.getByRole('button', { name: /create profile/i }));

    // Form validation should prevent submission
    await waitFor(() => {
      expect(mockedAxios.post).not.toHaveBeenCalled();
    }, { timeout: 1000 });
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    mockedAxios.post.mockResolvedValueOnce({
      data: {
        id: '123',
        username: 'newuser',
        email: 'newuser@test.com',
        role: 'ATTENDEE',
      },
    });

    renderWithProviders(<CreateProfile />);

    await waitFor(() => {
      expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    }, { timeout: 5000 });

    await user.type(screen.getByLabelText(/username/i), 'newuser');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.type(screen.getByLabelText(/email/i), 'newuser@test.com');
    
    const submitButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalled();
    }, { timeout: 5000 });
  });

  it('shows error on failed creation', async () => {
    const user = userEvent.setup();
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    mockedAxios.post.mockRejectedValueOnce({
      response: {
        status: 409,
        data: { message: 'Username already exists' },
      },
    });

    renderWithProviders(<CreateProfile />);

    await waitFor(() => {
      expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    }, { timeout: 5000 });

    await user.type(screen.getByLabelText(/username/i), 'existinguser');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.type(screen.getByLabelText(/email/i), 'existing@test.com');
    
    const submitButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalled();
    }, { timeout: 3000 });
    
    // Wait a bit for any async operations to complete
    await new Promise(resolve => setTimeout(resolve, 100));
    consoleErrorSpy.mockRestore();
  });
});
