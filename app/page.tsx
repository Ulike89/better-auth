import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row sm:flex-wrap">
          <Link
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#ccc] hover:text-foreground md:w-45"
            href="/auth/login"
          >
            Ir al login
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#ccc] hover:text-foreground md:w-45"
            href="/dashboard"
          >
            Ir al dashboard
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-background hover:text-foreground md:w-45"
            href="/auth/two-factor"
          >
            Ir a two-factor
          </Link>
        </div>
      </main>
    </div>
  );
}
