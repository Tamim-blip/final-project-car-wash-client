"use client";

import { useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BRANCHES } from "@/lib/services";

type ServiceFiltersProps = {
  search: string;
  branch: string;
};

export default function ServiceFilters({ search, branch }: ServiceFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(search);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Update one URL param, then let the server page refetch from the backend.
  function updateParam(key: string, nextValue: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (nextValue) {
      params.set(key, nextValue);
    } else {
      params.delete(key);
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function handleSearchChange(nextValue: string) {
    setValue(nextValue);

    // Wait until the user stops typing, then update the URL.
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      updateParam("search", nextValue.trim());
    }, 400);
  }

  return (
    <div className="mt-6 space-y-3">
      <Input
        value={value}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Search by service name..."
        className="max-w-sm"
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant={branch ? "outline" : "default"}
          onClick={() => updateParam("branch", "")}
        >
          All
        </Button>

        {BRANCHES.map((item) => (
          <Button
            key={item}
            variant={branch === item ? "default" : "outline"}
            onClick={() => updateParam("branch", item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
}
