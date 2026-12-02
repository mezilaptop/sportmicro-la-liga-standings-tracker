import { renderHook, act } from '@testing-library/react';
import useStandings from '../hooks/useStandings';
import sportmicroClient from '../api/sportmicroClient';

jest.mock('../api/sportmicroClient');

describe('useStandings', () => {
  it('fetches standings successfully', async () => {
    const mockStandings = [{ team: 'Real Madrid', points: 75 }];
    (sportmicroClient.get as jest.Mock).mockResolvedValueOnce({ data: mockStandings });

    const { result, waitForNextUpdate } = renderHook(() => useStandings('1'));

    await act(async () => {
      await new Promise<void>(resolve => setTimeout(resolve, 10));
      await waitForNextUpdate();
    });

    expect(result.current.standings).toEqual(mockStandings);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('handles error on fetch failure', async () => {
    (sportmicroClient.get as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    const { result, waitForNextUpdate } = renderHook(() => useStandings('1'));

    await act(async () => {
      await new Promise<void>(resolve => setTimeout(resolve, 10));
      await waitForNextUpdate();
    });

    expect(result.current.error).toBe('Failed to fetch standings');
  });

  it('handles timeout error', async () => {
    jest.useFakeTimers();
    (sportmicroClient.get as jest.Mock).mockImplementationOnce(() => new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Request timeout')), 6000);
    }));

    const { result, waitForNextUpdate } = renderHook(() => useStandings('1'));

    await act(async () => {
      jest.advanceTimersByTime(6000);
      await new Promise<void>(resolve => setTimeout(resolve, 10));
      await waitForNextUpdate();
    });

    expect(result.current.error).toEqual('Request timeout');
  });
});