import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import z from 'zod';
import { JWT } from 'next-auth/jwt';
import { Session } from 'next-auth';
import { prisma } from './lib/prisma/prisma';
import bcrypt from 'bcrypt';

declare module "next-auth" {
  interface User {
    id?: string;
    email?: string;
    image?: string;
    firstName?: string;
    lastName?: string;
    gender?: string;
  }
  interface Session {
    user: {
      id?: string;
      email?: string;
      image?: string;
      firstName?: string;
      lastName?: string;
      gender?: string;
      [key: string]: any;
    };
  }
}

async function getUser(email: string) {
  try {
    const user = await prisma.agents.findUnique({
      where: {
        email: email,
      },
    });
  return user;
  } catch(error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');    
  }

}
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [Credentials({
    name: 'Credentials',
    async authorize(credentials) {
const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);
        
        if (!parsedCredentials.success) return null;

        const { email, password } = parsedCredentials.data;
        const user = await getUser(email);
        console.log(user);
        console.log(user?.password);
        if (!user) return null;
        const hashedpassword = user.password.replace(/^\$2y\$/, '$2a$');
        const passwordsMatch = await bcrypt.compare(password, hashedpassword);
        console.log(passwordsMatch);
        if (!passwordsMatch) return null;

        return {
          id: user.id.toString(),
          name: user.name,
          email: user.email,
        }; 
    },       

  })],

  callbacks: {
    async jwt({ token, user }: { token: JWT; user: any }): Promise<JWT> {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }): Promise<Session> {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      return session;
  },
  },
  

});