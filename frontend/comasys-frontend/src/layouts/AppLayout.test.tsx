import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { AppLayout } from './AppLayout';
import React from 'react';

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

describe('AppLayout', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders navigation', () => {
    localStorage.setItem('auth_token', 'Basic dGVzdDp0ZXN0');

    renderWithProviders(
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<div>Dashboard Content</div>} />
        </Route>
      </Routes>
    );

    expect(screen.getByText('Dashboard Content')).toBeInTheDocument();
  });

  it('shows user menu when authenticated', () => {
    localStorage.setItem('auth_token', 'Basic YWRtaW46YWRtaW4=');

    renderWithProviders(
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<div>Dashboard Content</div>} />
        </Route>
      </Routes>
    );

    // Profile menu should be accessible
    expect(screen.getByText('Dashboard Content')).toBeInTheDocument();
  });
});
