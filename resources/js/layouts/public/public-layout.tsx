import { Link, usePage } from '@inertiajs/react';
import { FolderGit2, LogIn } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { login } from '@/routes';

const AppName = import.meta.env.VITE_APP_NAME;

export default function PublicLayout({
    children,
    title,
}: {
    children: ReactNode;
    title?: string;
}) {
    const { auth } = usePage().props;
    const { user } = auth as {
        user: any;
    };

    return (
        <div className="flex min-h-svh w-full flex-col">
            <header className="fixed top-0 left-0 w-full bg-white/30 backdrop-blur-md">
                <nav className="flex items-center justify-between px-8 py-4 md:px-24">
                    <h1 className="font-bold">{title || AppName}</h1>
                    <div className="flex items-center gap-2">
                        <Link href="/" className="">
                            Home
                        </Link>
                    </div>
                    <div>
                        <Button asChild variant={'outline'} size={'sm'}>
                            {user ? (
                                <Link href="/dashboard" className="">
                                    <FolderGit2 /> Dashboard
                                </Link>
                            ) : (
                                <Link href={login()} className="">
                                    <LogIn /> Login
                                </Link>
                            )}
                        </Button>
                    </div>
                </nav>
            </header>
            <main className="flex-1 px-8 pt-16 md:px-24 md:pt-16">
                {children}
            </main>
            <footer className="flex w-full flex-col bg-accent p-8 md:px-24">
                <div className="flex flex-col justify-between gap-2 md:flex-row">
                    <div>
                        <h5 className="text-lg font-semibold">{AppName}</h5>
                        <p className="text-muted-foreground">
                            {AppName} is a web application that allows users to
                            manage events and attendees.
                        </p>
                    </div>
                    <div>
                        <h5 className="text-lg font-semibold">Contact Us</h5>

                        <ul className="text-muted-foreground">
                            <li>Email: alginugraha21@gmail.com</li>
                            <li>Phone: +62 8314-1818-790</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 flex justify-center">
                    <p className="text-sm text-muted-foreground">
                        copyright © {new Date().getFullYear()} {AppName}
                    </p>
                </div>
            </footer>
        </div>
    );
}
