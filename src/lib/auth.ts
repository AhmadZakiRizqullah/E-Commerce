import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { isAdmin } from './admin';

// shortcut: setiap sesi login dianggap admin, tambahkan role sebelum membuat login pelanggan
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Admin',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Kata sandi', type: 'password' },
      },
      authorize: async (input) =>
        isAdmin(input?.email, input?.password) ? { id: 'admin', email: input?.email } : null,
    }),
  ],
};
