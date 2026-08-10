import React from "react";
import { Button } from "@/components/ui/button";
import { Chrome, Github } from "lucide-react";
import { signIn } from "@/auth";

async function handleGoogleSignIn(){
"use server"
await signIn("google")
}

async function handleGithubSignIn(){
"use server"
await signIn("github")
}

const SignInFormClient = () => {
  return (
    <div className="w-full rounded-lg border border-border p-8">
      <h1 className="font-mono text-xl font-semibold text-center text-foreground">
        sign in
      </h1>
      <p className="mt-1 text-sm text-center text-muted-foreground">
        Choose your preferred sign-in method
      </p>

      <div className="mt-6 grid gap-3">
        <form action={handleGoogleSignIn}>
          <Button type="submit" variant={"outline"} className="w-full">
            <Chrome className="mr-2 h-4 w-4" />
            <span>Sign in with Google</span>
          </Button>
        </form>
        <form action={handleGithubSignIn}>
          <Button type="submit" variant={"outline"} className="w-full">
            <Github className="mr-2 h-4 w-4" />
            <span>Sign in with GitHub</span>
          </Button>
        </form>
      </div>

      <p className="mt-6 text-sm text-center text-muted-foreground">
        By signing in, you agree to our{" "}
        <span className="underline">Terms of Service</span> and{" "}
        <span className="underline">Privacy Policy</span>.
      </p>
    </div>
  );
};

export default SignInFormClient;
