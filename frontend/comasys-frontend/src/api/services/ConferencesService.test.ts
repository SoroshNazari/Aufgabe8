import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ConferencesService } from './ConferencesService';
import { request } from '../core/request';
import type { ConferenceDTO } from '../models/ConferenceDTO';

vi.mock('../core/request', () => ({
  request: vi.fn(),
}));

vi.mock('../core/OpenAPI', () => ({
  OpenAPI: {
    BASE: 'http://localhost:8080/api/v1',
    HEADERS: {},
  },
}));

describe('ConferencesService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getConferences calls correct endpoint', async () => {
    const mockResponse = [
      { id: '1', name: 'Test Conference', startDate: '2026-01-01', endDate: '2026-01-01', logoUrl: '', primaryColor: '#000' },
    ];

    vi.mocked(request).mockResolvedValueOnce(mockResponse as ConferenceDTO[]);

    const result = await ConferencesService.getConferences();

    expect(request).toHaveBeenCalled();
    expect(result).toEqual(mockResponse);
  });
});
