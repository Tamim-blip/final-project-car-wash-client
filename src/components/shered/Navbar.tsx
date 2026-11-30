'use client'

import { useState } from "react";
import Link from "next/link";
import {
  CarFront,
  Droplets,
  Grid2x2,
  Info,
  Menu,
  Phone,
  Scale,
  User,
  X,
} from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "@/lib/auth-client";
import { auth } from "@/lib/auth";
import { NavDropDown } from "./navBarDropDown";

const PHONE_DISPLAY = "+880170678-5160";
const PHONE_HREF = "tel:+8801706785160";
const WHATSAPP_HREF = "https://wa.me/8801706785160";
const ACCOUNT_HREF = "#account";
const BOOKING_HREF = "#book";

const NAV_LINKS = [
  { label: "Services", href: "#services", icon: Grid2x2 },
  { label: "Compare", href: "#compare", icon: Scale },
  { label: "About Us", href: "#about", icon: Info },
] as const;

const TOP_ICON_LINK =
  "inline-flex size-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

function Logo() {
  return (
    <Link
      href="/"
      aria-label="Car wash home"
      className="group inline-flex shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
    >
      <span className="relative grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#35468c] to-[#101a44] ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105 sm:size-14">
        <CarFront
          aria-hidden
          className="size-7 translate-y-0.5 text-brand-accent sm:size-8"
          strokeWidth={2.1}
        />
        <Droplets
          aria-hidden
          className="absolute top-1.5 right-1.5 size-3 text-sky-300 sm:size-3.5"
        />
      </span>
    </Link>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);


const {data : session} = useSession()



  return (
    <header className="sticky top-0 z-50">
      {/* Contact bar */}
      <div className="bg-brand text-brand-foreground">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[70px] sm:px-6">
          <Logo />

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href={PHONE_HREF}
              aria-label={`Call us now at ${PHONE_DISPLAY}`}
              className={cn(TOP_ICON_LINK, "sm:hidden")}
            >
              <Phone aria-hidden className="size-5" />
            </Link>

            <Link
              href={PHONE_HREF}
              className="mr-1 hidden items-center gap-2 rounded-full px-2 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:inline-flex lg:mr-3 lg:text-base"
            >
              <span>Call us now:</span>
              <span className="font-semibold text-white">{PHONE_DISPLAY}</span>
            </Link>

            <Link
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with us on WhatsApp"
              className={TOP_ICON_LINK}
            >
              <WhatsAppIcon className="size-5" />
            </Link>

            {
              session?.user ? <>
              <NavDropDown></NavDropDown>
              </> : <>
              <Link href= '/sign-in'>
            <Button variant= 'secondary'>Sign in</Button>
            </Link>

              </>
            }
          
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="border-b border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex lg:gap-10"
          >
            {NAV_LINKS.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group relative inline-flex items-center gap-2.5 rounded-md py-2 text-base font-medium text-brand transition-colors hover:text-brand/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 lg:text-[1.0625rem]"
              >
                <Icon
                  aria-hidden
                  className="size-5 text-brand/65 transition-colors group-hover:text-brand/80"
                  strokeWidth={1.9}
                />
                {label}
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-accent transition-transform duration-200 group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <Sheet
            open={menuOpen}
            onOpenChange={(open) => setMenuOpen(open)}
          >
            <SheetTrigger
              aria-label="Open navigation menu"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-10 text-brand hover:bg-brand/5 md:hidden",
              )}
            >
              <Menu aria-hidden className="size-5" />
            </SheetTrigger>

            <SheetContent
              side="left"
              showCloseButton={false}
              className="gap-0 border-0 p-0 data-[side=left]:w-80"
            >
              <SheetHeader className="relative border-b border-white/10 bg-brand px-5 py-5 pr-14 text-left">
                <SheetTitle className="text-white">Menu</SheetTitle>
                <SheetDescription className="text-white/70">
                  Book your next car wash in minutes.
                </SheetDescription>

                <SheetClose
                  aria-label="Close navigation menu"
                  className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <X aria-hidden className="size-5" />
                </SheetClose>
              </SheetHeader>

              <div className="flex flex-1 flex-col overflow-y-auto p-4">
                <nav aria-label="Mobile navigation">
                  <ul className="space-y-1">
                    {NAV_LINKS.map(({ label, href, icon: Icon }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={closeMenu}
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-brand transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                        >
                          <Icon
                            aria-hidden
                            className="size-5 text-brand/60"
                            strokeWidth={1.9}
                          />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <a
                    href={PHONE_HREF}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-brand transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                  >
                    <Phone aria-hidden className="size-4 text-brand/60" />
                    {PHONE_DISPLAY}
                  </a>

                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <a
                      href={WHATSAPP_HREF}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                    >
                      <WhatsAppIcon className="size-4" />
                      WhatsApp
                    </a>

                    <Link
                      href={ACCOUNT_HREF}
                      onClick={closeMenu}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                    >
                      <User aria-hidden className="size-4 text-brand/60" />
                      Account
                    </Link>
                  </div>
                </div>

                <Link
                  href={BOOKING_HREF}
                  onClick={closeMenu}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-5 h-12 w-full rounded-xl bg-brand-accent text-base font-semibold text-white hover:bg-brand-accent/90 focus-visible:ring-brand-accent/50",
                  )}
                >
                  Book Now
                </Link>
              </div>
            </SheetContent>
          </Sheet>

          <Link
            href={BOOKING_HREF}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-xl bg-brand-accent px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-accent/90 focus-visible:ring-brand-accent/50 sm:h-10 sm:px-8 lg:h-12 lg:px-12 lg:text-base",
            )}
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
