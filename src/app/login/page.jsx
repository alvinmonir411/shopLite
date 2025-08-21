"use client";
import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (session) {
      toast.success(`Welcome back, ${session.user.name}!`);
      router.push("/");
    }
  }, [session, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">Login with Google</h1>
      <button
        onClick={() => signIn("google", { callbackUrl: "/" })}
        className="btn btn-primary"
      >
        Sign in with Google
      </button>
    </div>
  );
}
