import '@testing-library/jest-dom/vitest'; // jest-dom matchers adapted for Vitest
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
