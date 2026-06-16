import { ArrowLeft, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-ink/10 bg-white p-6 shadow-panel">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink/66 hover:text-ink">
          <ArrowLeft size={17} />
          Back
        </Link>
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-mint">
          <GraduationCap size={24} />
        </div>
        <h1 className="mt-4 text-2xl font-bold">Welcome to Flex</h1>
        <p className="mt-2 text-sm text-ink/64">A placeholder login screen ready for auth integration.</p>
        <form className="mt-6 grid gap-4">
          <label className="text-sm font-semibold">
            Email
            <input type="email" placeholder="you@example.com" className="mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean" />
          </label>
          <label className="text-sm font-semibold">
            Password
            <input type="password" placeholder="password" className="mt-1 w-full rounded-md border border-ink/12 bg-paper px-3 py-2.5 outline-none focus:border-ocean" />
          </label>
          <button type="button" className="rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/88">
            Continue
          </button>
        </form>
      </section>
    </main>
  );
}
