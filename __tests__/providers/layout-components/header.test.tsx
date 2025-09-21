import { UserType } from '@/interfaces';
import Header from '@/providers/layout-components/header';
import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// 1. Mock socket
const mockEmit = vi.fn();
const mockOn = vi.fn();
vi.doMock('@/config/socket', () => ({
  __esModule: true,
  default: {
    emit: mockEmit,
    on: mockOn,
  },
}));

// 2. Mock server action
vi.mock('@/server-actions/users', () => ({
  getCurrentinUserFromDB: () => ({ user: 'user' }),
}));

// 3. Mock CurrentUserInfo
vi.mock('@/providers/layout-components/current-user-info', () => ({
  __esModule: true,
  default: ({ showCurrentUserInfo }: { showCurrentUserInfo: boolean }) =>
    showCurrentUserInfo ? <div data-testid='current-user-info' /> : null,
}));

type UserTypeMock = {
  user: {
    currentUserData: Pick<UserType, '_id' | 'name' | 'profilePicture'> | null;
  };
};

function makeStore(initialState: UserTypeMock) {
  return configureStore({ reducer: (s = initialState) => s });
}

let store: ReturnType<typeof makeStore>;
let initialState: UserTypeMock;

beforeEach(() => {
  vi.clearAllMocks();
  initialState = {
    user: {
      currentUserData: null,
    },
  };
  store = makeStore(initialState);
});

describe('Header (using AntD Avatar)', () => {
  it('renders static Avatar and title initially', () => {
    render(
      <Provider store={store}>
        <Header />
      </Provider>
    );

    expect(screen.getByText('Parche Chat')).toBeInTheDocument();
    expect(screen.getByTestId('static-avatar')).toBeInTheDocument();
  });
  /* 
  it('renders user Avatar when currentUserData exists', async () => {
    const fakeUser = {
      _id: 'u1',
      name: 'Redux User',
      profilePicture: 'https://example.com/redux-avatar.png',
    };

    store = makeStore({
      currentUserData: fakeUser,
    });

    render(
      <Provider store={store}>
        <Header />
      </Provider>
    );

    expect(screen.getByText('Redux User')).toBeInTheDocument();
    expect(screen.getByTestId('user-avatar')).toBeInTheDocument();

    await waitFor(() => expect(mockEmit).toHaveBeenCalledWith('join', 'u1'));
  });

  it('opens CurrentUserInfo when user Avatar is clicked', () => {
    const fakeUser = {
      _id: 'u1',
      name: 'Redux User',
      profilePicture: 'avatar.png',
    };

    store = makeStore({
      currentUserData: fakeUser,
    });

    render(
      <Provider store={store}>
        <Header />
      </Provider>
    );

    fireEvent.click(screen.getByTestId('user-avatar'));
    expect(screen.getByTestId('current-user-info')).toBeInTheDocument();
  }); */
});
