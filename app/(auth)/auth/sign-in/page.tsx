import SignInFormClient from "@/modules/auth/components/sign-in-form-client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div className="flex w-full max-w-sm flex-col items-center">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <Image src={"/logo.svg"} alt="Logo" height={32} width={32} />
        <span className="font-mono font-semibold text-lg text-foreground">kiln</span>
      </Link>

      <SignInFormClient />
    </div>
  );
};

export default Page;
