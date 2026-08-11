"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { LogOut, User } from "lucide-react";
import LogoutButton from "./logout-button";
import { useCurrentUser } from "../hooks/use-current-user";

const UserButton = () => {

  const user = useCurrentUser()
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className={cn("relative rounded-full")}>
          <Avatar>
            {user?.image && !imageFailed ? (
              // Routed through next/image (same-origin) instead of a raw <img>,
              // since the page's COEP header blocks direct cross-origin avatar fetches.
              <Image
                src={user.image}
                alt={user?.name || "User avatar"}
                fill
                sizes="32px"
                className="object-cover"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <AvatarFallback className="bg-brand">
                <User className="text-brand-foreground" />
              </AvatarFallback>
            )}
          </Avatar>
        </div>
      </DropdownMenuTrigger>

    <DropdownMenuContent className="mr-4">
      <DropdownMenuItem>
        <span>
          {user?.email}
        </span>
      </DropdownMenuItem>
      <DropdownMenuSeparator/>
        <LogoutButton>
            <DropdownMenuItem>
                <LogOut className="h-4 w-4 mr-2"/>
                LogOut
            </DropdownMenuItem>
        </LogoutButton>
    </DropdownMenuContent>

    </DropdownMenu>
  );
};

export default UserButton;
