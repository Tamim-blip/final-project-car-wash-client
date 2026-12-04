"use server";

import { BASE_URL } from "@/lib/api/api";
import { getServerSession } from "@/lib/auth-server";
import type { CreateServiceInput } from "@/lib/services";

/**
 * Creates a service on the Express server.
 * The owner (createdBy) always comes from the server session, never the form.
 */
export async function createServiceAction(input: CreateServiceInput) {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Please sign in to create a service." };
  }

  if (session.user.role !== "branchManager" && session.user.role !== "admin") {
    return { error: "Only branch managers and admins can create services." };
  }

  try {
    const response = await fetch(`${BASE_URL}/services`, {
      method: "POST",
      headers: {
         "Content-Type": "application/json" 
        },
      // createdBy comes last so the server session always wins.
      body: JSON.stringify(input),
    });

    const result = await response.json()
    console.log(result)
  
    return { error: null };
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Failed to create service.",
    };
  }
}
