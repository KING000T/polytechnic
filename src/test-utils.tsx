import { render } from '@testing-library/react';
import { AuthProvider } from './contexts/AuthContext';
import { vi } from 'vitest';
import '@testing-library/jest-dom';

// Mock firebase/auth
vi.mock('./lib/firebase', () => ({
  auth: {
    currentUser: null,
    onAuthStateChanged: vi.fn(),
    signInWithEmailAndPassword: vi.fn(),
    signOut: vi.fn(),
    createUserWithEmailAndPassword: vi.fn(),
  },
}));

// Custom render function that includes providers
const customRender = (ui: React.ReactElement, options = {}) =>
  render(ui, {
    wrapper: ({ children }) => (
      <AuthProvider>
        {children}
      </AuthProvider>
    ),
    ...options,
  });

// Re-export everything
export * from '@testing-library/react';
// Override render method
export { customRender as render };
