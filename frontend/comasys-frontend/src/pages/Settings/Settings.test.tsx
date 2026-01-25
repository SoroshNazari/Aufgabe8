import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Settings } from './Settings';
import React from 'react';

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <MantineProvider>
      <MemoryRouter>
        {component}
      </MemoryRouter>
    </MantineProvider>
  );
};

describe('Settings', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders settings page', () => {
    renderWithProviders(<Settings />);
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('has logout button', () => {
    renderWithProviders(<Settings />);
    expect(screen.getByRole('button', { name: /logout/i })).toBeInTheDocument();
  });

  it('clears localStorage on logout', async () => {
    const user = userEvent.setup();
    localStorage.setItem('auth_token', 'test-token');

    renderWithProviders(<Settings />);

    const logoutButton = screen.getByRole('button', { name: /logout/i });
    await user.click(logoutButton);

    expect(localStorage.getItem('auth_token')).toBeNull();
  });
});
