import { auth } from "@/auth";
import Link from "next/link";
import Image from "next/image";
import { signOut } from '@/auth';

export default async function AuthDisplay() {
    const session = await auth();
    const isLoggedIn = !!session?.user;
    return (
        <>
            {isLoggedIn ? (
                <div className="flex items-center lg:order-2">
                    <span className="text-gray-800 dark:text-white font-medium mr-4">Hello, {session?.user?.name}</span>
                    <form
                        action={async () => {
                            'use server';
                            await signOut({ redirectTo: '/' });
                        }}
                    >
                        <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
                            <div className="hidden md:block">Sign Out</div>
                        </button>
                    </form>
                </div>
            ) : (
                <div>
                    <Link href="/agent/login" className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800">Log in</Link>
                </div>
            )}
        </>
    );
}