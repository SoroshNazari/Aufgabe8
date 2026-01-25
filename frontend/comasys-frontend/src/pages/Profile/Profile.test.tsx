import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Profile } from './Profile';
import React from 'react';

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <MantineProvider>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </MantineProvider>
  );
};

describe('Profile', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders profile page', () => {
    renderWithProviders(<Profile />);
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('displays username from auth token', () => {
    localStorage.setItem('auth_token', 'Basic YWRtaW46YWRtaW4='); // admin:admin

    renderWithProviders(<Profile />);

    // Username appears in title and in the username field
    const adminElements = screen.getAllByText('admin');
    expect(adminElements.length).toBeGreaterThan(0);
  });

  it('displays user role', () => {
    localStorage.setItem('auth_token', 'Basic YWRtaW46YWRtaW4=');

    renderWithProviders(<Profile />);

    // Role is displayed as uppercase - check for badge or text
    const adminElements = screen.getAllByText('ADMIN');
    expect(adminElements.length).toBeGreaterThan(0);
  });

  it('displays email', () => {
    localStorage.setItem('auth_token', 'Basic YWRtaW46YWRtaW4=');

    renderWithProviders(<Profile />);

    expect(screen.getByText('admin@comasys.local')).toBeInTheDocument();
  });

  it('shows N/A when no token', () => {
    renderWithProviders(<Profile />);

    // N/A appears multiple times (username, email), so use getAllByText
    const naElements = screen.getAllByText('N/A');
    expect(naElements.length).toBeGreaterThan(0);
  });
});
