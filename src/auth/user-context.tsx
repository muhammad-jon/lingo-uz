'use client';

import type { CurrentUser } from 'src/server/current-user';

import { useContext, createContext } from 'react';

// ----------------------------------------------------------------------

const UserContext = createContext<CurrentUser | null>(null);

type Props = {
  value: CurrentUser;
  children: React.ReactNode;
};

// Server komponentdan ishlatilgani uchun `UserContext.Provider` ni to'g'ridan-to'g'ri eksport qilib bo'lmaydi
export function UserProvider({ value, children }: Props) {
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const user = useContext(UserContext);

  if (!user) {
    throw new Error('useUser: UserProvider ichida ishlatilishi kerak');
  }

  return user;
}
