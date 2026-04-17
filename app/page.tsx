import { SignIn } from "@stackframe/stack";
import { stackServerApp } from "../stack";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const user = await stackServerApp.getUser();
  if (user) redirect("/app");

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Recipe Generator
        </h1>
        <SignIn />
      </div>
    </main>
  );
}
