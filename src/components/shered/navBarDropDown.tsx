"use client"

import {
  CreditCardIcon,
  LogOutIcon,
  User,
  UserIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { useRouter } from "next/navigation";
import { toast } from "../ui/toast";
import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";


const TOP_ICON_LINK =
  "inline-flex size-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

export function NavDropDown() {

    const router = useRouter()

    const {data : session} = useSession()

    const role = session?.user?.role


   const handleSignOut = async () => {
  try {
    await signOut()

    toast.add({
      type: "success",
      title: "Logout successful",
    })

    router.push("/")
    router.refresh()
  } catch (error) {
    console.error("Logout failed:", error)

    toast.add({
      type: "error",
      title: "Logout failed",
    })
  }
}
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={
         <Button
         variant= 'ghost'
              aria-label="Open your account"
              className={TOP_ICON_LINK}
            >
              <User aria-hidden className="size-5" />
            </Button>
      } />
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon/>
          <Link href={`/dashBoard/${role}`}>
          Dashboard
          </Link>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut} variant="destructive">
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
