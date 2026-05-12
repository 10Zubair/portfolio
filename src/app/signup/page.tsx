import Link from "next/link";

import { SignupForm } from "@/components/signup-form";

export const metadata = {
  title: "Sign up",
  description: "Create a Jerry account.",
};

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 p-8">
      <Link href="/" className="text-muted-foreground text-sm underline-offset-4 hover:underline">
        ← Back home
      </Link>
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
        <p className="text-muted-foreground text-sm">
          Validated end-to-end with Zod + react-hook-form.
        </p>
      </div>
      <SignupForm />
    </main>
  );
}
