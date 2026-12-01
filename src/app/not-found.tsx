import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-8xl font-bold text-outline md:text-9xl">404</h1>
      <p className="text-muted-foreground">This page drifted off into space.</p>
      <Link href="/" className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">
        Back home
      </Link>
    </main>
  );
}
