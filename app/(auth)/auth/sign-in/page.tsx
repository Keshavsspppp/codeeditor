import SignInFormClient from "@/modules/auth/components/sign-in-form-client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div className="flex flex-col items-center px-4">
      <Link href="/" className="flex items-center gap-2 mb-6">
        <Image src={"/logo.svg"} alt="Logo" height={40} width={40} />
        <span className="font-extrabold text-lg">VibeCode Editor</span>
      </Link>

      <Image
        src={"/login.svg"}
        alt="Illustration of a person signing in"
        height={220}
        width={220}
        className="mb-2 object-cover"
      />
      <SignInFormClient />
    </div>
  );
};

export default Page;
