import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, CalendarCheckIcon, ClockIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getService } from "@/lib/api/api";
import type { Service } from "@/lib/services";

const ServiceDetailPage = async ({ params }: PageProps<"/services/[id]">) => {
  const { id } = await params;
  const response = await getService(id);

  if (!response.success || !response.data) {
    notFound();
  }

  const service: Service = response.data;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 mb-4"
        render={<Link href="/services" />}
      >
        <ArrowLeftIcon aria-hidden />
        Back to services
      </Button>

      <Card>
        {service.image ? (
          <Image
            src={service.image}
            alt={service.name}
            width={1200}
            height={600}
            className="h-72 w-full object-cover"
          />
        ) : (
          <div className="grid h-72 w-full place-items-center bg-muted text-sm text-muted-foreground">
            No image
          </div>
        )}

        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="text-2xl">{service.name}</CardTitle>
            <Badge variant="outline">{service.branch}</Badge>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold">
              ৳{Number(service.price).toLocaleString()}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <ClockIcon aria-hidden className="size-4" />
              {service.duration} min
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-medium">Description</h2>
            <p className="text-sm text-muted-foreground">
              {service.description}
            </p>
          </div>

          {service.keyFeatures?.length ? (
            <div className="space-y-2">
              <h2 className="font-medium">Key features</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {service.keyFeatures.map((feature, index) => (
                  <li key={`${feature}-${index}`}>{feature}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {service.slots?.length ? (
            <div className="space-y-2">
              <h2 className="font-medium">Available slots</h2>
              <div className="flex flex-wrap gap-2">
                {service.slots.map((slot, index) => (
                  <Badge key={`${slot}-${index}`} variant="secondary">
                    {slot}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}

          <Button size="lg" className="w-full sm:w-auto">
            <CalendarCheckIcon aria-hidden />
            Book now
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ServiceDetailPage;
