import Link from "next/link";
import {
  EllipsisIcon,
  EyeIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getServices } from "@/lib/api/api";
import type { Service } from "@/lib/services";
import React from "react";
import { getServerSession } from "@/lib/auth-server";

const ServicesPage = async () => {

  const session = await getServerSession()
  const createdBy = session?.user?.id
  const response = await getServices(`createdBy=${createdBy}`);
  const serviceData: Service[] = response.data ?? [];

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Services</h1>
          <p className="text-sm text-muted-foreground">
            All wash services currently offered.
          </p>
        </div>

        <Button render={<Link href="/dashBoard/branchManager/add-service" />}>
          <PlusIcon aria-hidden />
          Create service
        </Button>
      </div>

      <div className="rounded-xl ring-1 ring-foreground/10">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Duration</TableHead>
              
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {serviceData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-8 text-center text-muted-foreground"
                >
                  No services found.
                </TableCell>
              </TableRow>
            ) : (
              serviceData.map((service) => (
                <TableRow key={service._id}>
                  <TableCell className="font-medium">{service.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{service.branch}</Badge>
                  </TableCell>
                  <TableCell>৳{Number(service.price).toLocaleString()}</TableCell>
                  <TableCell>{service.duration} min</TableCell>
                  
                  <TableCell className="text-muted-foreground">
                    {service.createdAt
                      ? new Date(service.createdAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button variant="ghost" size="icon-sm">
                            <EllipsisIcon aria-hidden />
                            <span className="sr-only">Open actions</span>
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <EyeIcon aria-hidden />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <PencilIcon aria-hidden />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">
                          <Trash2Icon aria-hidden />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ServicesPage;
