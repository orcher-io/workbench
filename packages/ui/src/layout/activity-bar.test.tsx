import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Theme } from '@radix-ui/themes';
import { ActivityBar, type ActivityBarItem } from './activity-bar';

const items = (onClick = vi.fn()): ActivityBarItem[] => [
  { id: 'runs', icon: <svg />, label: 'Runs', onClick },
  { id: 'workers', icon: <svg />, label: 'Workers', active: true },
];

describe('ActivityBar', () => {
  it('names each item, so it can be found and used without seeing its icon', () => {
    const onClick = vi.fn();
    render(<Theme><ActivityBar items={items(onClick)} /></Theme>);
    const bar = screen.getByRole('navigation', { name: 'Activity bar' });
    const runs = screen.getByRole('button', { name: 'Runs' });
    expect(bar.contains(runs)).toBe(true);
    expect(screen.getByRole('button', { name: 'Workers' }).getAttribute('aria-current')).toBe('page');
    fireEvent.keyDown(runs, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('shows labels beside the icons only when asked', () => {
    const { rerender } = render(<Theme><ActivityBar items={items()} /></Theme>);
    expect(screen.queryByText('Runs')).toBeNull();
    rerender(<Theme><ActivityBar items={items()} showLabels /></Theme>);
    expect(screen.getByText('Runs')).toBeTruthy();
  });
});
