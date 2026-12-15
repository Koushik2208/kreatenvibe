import { signIn } from "@/auth";
import { Logo } from "@/components/ui/Logo";
import { Heading } from "@/components/ui/Heading";

export const metadata = { title: "Admin login" };

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-admin-bg px-6">
      <div className="w-full max-w-sm rounded-panel border border-line bg-white p-10 text-center">
        <div className="flex justify-center">
          <Logo href="/" height={28} />
        </div>
        <Heading as="h1" size="h2" className="mt-8 !text-[1.75rem]">
          Admin sign in
        </Heading>
        <p className="mt-3 text-sm text-muted">
          Sign in with an authorized Google account to manage projects and the Lab.
        </p>
        <form
          className="mt-8"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/admin" });
          }}
        >
          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Sign in with Google
          </button>
        </form>
      </div>
    </main>
  );
}
