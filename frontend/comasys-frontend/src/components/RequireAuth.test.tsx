import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { RequireAuth } from './RequireAuth';
import React from 'react';

const TestComponent = () => <div>Protected Content</div>;

describe('RequireAuth', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders children when user is authenticated', () => {
    localStorage.setItem('auth_token', 'Basic dGVzdDp0ZXN0');

    render(
      <MemoryRouter>
        <Routes>
          <Route element={<RequireAuth />}>
            <Route path="/" element={<TestComponent />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('redirects to login when user is not authenticated', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<TestComponent />} />
          </Route>
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });
});
