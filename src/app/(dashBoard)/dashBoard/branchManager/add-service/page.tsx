"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeftIcon, PlusIcon } from "lucide-react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { createServiceAction } from "@/lib/actions/services";
import {  type Branch } from "@/lib/services";
import { useSession } from "@/lib/auth-client";

function getText(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

function getList(form: FormData, key: string, separator: RegExp) {
  return getText(form, key)
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function BranchManagerAddServicePage() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {data : session} = useSession()
  
  const creatorId = session?.user?.id
  const branch = session?.user?.branch

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    

    const form = new FormData(event.currentTarget);

    const result = await createServiceAction({
      name: getText(form, "name"),
      branch: branch as Branch,
      image: getText(form, "image") || null,
      description: getText(form, "description"),
      price: Number(form.get("price")),
      duration: Number(form.get("duration")),
      keyFeatures: getList(form, "keyFeatures", /\r?\n/),
      slots: getList(form, "slots", /,/),
      createdBy : creatorId
    });

    if (result.error) {
      setError(result.error);
      setIsPending(false);
      return;
    }

    router.push("/dashBoard/branchManager/services");
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 p-4 md:p-6">
      <div className="space-y-1">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2"
          render={<Link href="/dashBoard/branchManager/services" />}
        >
          <ArrowLeftIcon aria-hidden />
          Back to services
        </Button>
        <h1 className="text-2xl font-semibold tracking-tight">
          Add a new service
        </h1>
        <p className="text-sm text-muted-foreground">
          Create a wash service for customers to browse and book.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Service details</CardTitle>
            <CardDescription>
              Fill in the information customers will see for this service.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-5">
            {error ? (
              <Alert variant="destructive">
                <AlertTitle>Could not create service</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            <div className="grid gap-2">
              <Label htmlFor="name">Service name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Premium exterior wash"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              

              <div className="grid gap-2">
                <Label htmlFor="price">Price (BDT)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="1200"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  name="duration"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="60"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://example.com/service.jpg"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe what is included in this wash service."
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="keyFeatures">Key features</Label>
              <Textarea
                id="keyFeatures"
                name="keyFeatures"
                placeholder={"Foam wash\nInterior vacuum\nTire shine"}
              />
              <p className="text-xs text-muted-foreground">
                Put one feature per line.
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="slots">Available slots</Label>
              <Input
                id="slots"
                name="slots"
                placeholder="09:00, 10:00, 11:00"
              />
              <p className="text-xs text-muted-foreground">
                Separate each slot with a comma.
              </p>
            </div>
          </CardContent>

          <CardFooter className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              render={<Link href="/dashBoard/branchManager/services" />}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Spinner /> : <PlusIcon aria-hidden />}
              {isPending ? "Creating..." : "Create service"}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
