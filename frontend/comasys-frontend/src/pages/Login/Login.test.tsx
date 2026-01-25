import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import axios from 'axios';
import { Login } from './Login';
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

describe('Login', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('renders login form', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByLabelText(/username or email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('validates username length on submit', async () => {
    const user = userEvent.setup();
    mockedAxios.get.mockRejectedValueOnce({ response: { status: 401 } });
    renderWithProviders(<Login />);

    const usernameInput = screen.getByLabelText(/username or email/i);
    await user.type(usernameInput, 'ab');
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitButton);

    // Form should prevent submission with invalid input
    await waitFor(() => {
      // Check that axios was not called (form validation prevented submission)
      expect(mockedAxios.get).not.toHaveBeenCalled();
    }, { timeout: 1000 });
  });

  it('validates password length on submit', async () => {
    const user = userEvent.setup();
    mockedAxios.get.mockRejectedValueOnce({ response: { status: 401 } });
    renderWithProviders(<Login />);

    const passwordInput = screen.getByLabelText(/password/i);
    await user.type(passwordInput, '1234');
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitButton);

    // Form should prevent submission with invalid input
    await waitFor(() => {
      // Check that axios was not called (form validation prevented submission)
      expect(mockedAxios.get).not.toHaveBeenCalled();
    }, { timeout: 1000 });
  });

  it('submits form with valid credentials', async () => {
    const user = userEvent.setup();
    mockedAxios.get.mockResolvedValueOnce({
      data: { username: 'admin', roles: ['ROLE_ADMIN'] },
    });

    renderWithProviders(<Login />);

    await user.type(screen.getByLabelText(/username or email/i), 'admin');
    await user.type(screen.getByLabelText(/password/i), 'admin');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(mockedAxios.get).toHaveBeenCalledWith('/api/v1/auth/me', {
        headers: expect.objectContaining({
          Authorization: expect.stringContaining('Basic'),
        }),
      });
    });
  });

  it('shows error on failed login', async () => {
    const user = userEvent.setup();
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    mockedAxios.get.mockRejectedValueOnce({
      response: { status: 401 },
    });

    renderWithProviders(<Login />);

    await user.type(screen.getByLabelText(/username or email/i), 'wrong');
    await user.type(screen.getByLabelText(/password/i), 'wrong');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText(/login failed/i)).toBeInTheDocument();
    }, { timeout: 3000 });
    
    consoleErrorSpy.mockRestore();
  });

  it('toggles test accounts visibility', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Login />);

    const toggleButton = screen.getByText(/show test accounts/i);
    await user.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByText(/admin:/i)).toBeInTheDocument();
      expect(screen.getByText(/speaker:/i)).toBeInTheDocument();
      expect(screen.getByText(/attendee:/i)).toBeInTheDocument();
    });
  });

  it('has create account link', () => {
    renderWithProviders(<Login />);
    expect(screen.getByText(/create an account/i)).toBeInTheDocument();
  });
});
