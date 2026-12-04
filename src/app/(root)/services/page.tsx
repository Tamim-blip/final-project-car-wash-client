import Image from "next/image";
import Link from "next/link";
import { ClockIcon, EyeIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ServiceFilters from "@/components/shered/ServiceFilters";
import { getServices } from "@/lib/api/api";
import { type Service } from "@/lib/services";

const ServicesPage = async ({ searchParams }: PageProps<"/services">) => {
  const params = await searchParams;
  const search = typeof params.search === "string" ? params.search : "";
  const branch = typeof params.branch === "string" ? params.branch : "";

  // Filters are sent to the backend, which does the actual filtering.
  const query = new URLSearchParams();
  if (search) query.set("search", search);
  if (branch) query.set("branch", branch);

  const response = await getServices(query.toString());
  const services: Service[] = response.data ?? [];
  const hasFilters = Boolean(search || branch);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight text-brand">
          Our Services
        </h1>
        <p className="text-sm text-muted-foreground">
          Pick a wash package that fits your car.
        </p>
      </div>

      <ServiceFilters search={search} branch={branch} />

      {services.length === 0 ? (
        <p className="mt-10 text-muted-foreground">
          {hasFilters
            ? "No services match your search."
            : "No services available right now."}
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service._id}>
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.name}
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="grid h-48 w-full place-items-center bg-muted text-sm text-muted-foreground">
                  No image
                </div>
              )}

              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle>{service.name}</CardTitle>
                  <Badge variant="outline">{service.branch}</Badge>
                </div>
              </CardHeader>

              <CardFooter className="justify-between gap-3">
                <div className="space-y-1">
                  <span className="block text-lg font-semibold">
                    ৳{Number(service.price).toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <ClockIcon aria-hidden className="size-3.5" />
                    {service.duration} min
                  </span>
                </div>

                <Button
                  variant="outline"
                  render={<Link href={`/services/${service._id}`} />}
                >
                  <EyeIcon aria-hidden />
                  View
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
