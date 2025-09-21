// __tests__/providers/layout-provider.test.tsx
import LayoutProvider from '@/providers/layout-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/', // safe default
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('../../src/providers/layout-components/header-wrapper', () => ({
  default: () => <div data-testid='mock-header'>Mock Header</div>,
}));

describe('LayoutProvider (named export)', () => {
  it('renders children', () => {
    render(
      <LayoutProvider>
        <div data-testid='child'>Hello child</div>
      </LayoutProvider>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByTestId('mock-header')).toBeInTheDocument();
  });
});
