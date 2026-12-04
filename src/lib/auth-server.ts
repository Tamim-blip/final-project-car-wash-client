import { headers } from "next/headers";

import { auth } from "@/lib/auth";

/**
 * Reads the Better Auth session on the server.
 * Use this in server components and server actions only.
 */
export async function getServerSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}
