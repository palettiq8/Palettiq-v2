"use client";

import { Fragment } from "react";
import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useLandingHomeLinkReset } from "@/hooks/useLandingHomeLinkReset";

interface PaletteLandingBreadcrumbItem {
  name: string;
  href: string;
}

interface PaletteLandingBreadcrumbsProps {
  items: readonly PaletteLandingBreadcrumbItem[];
}

export function PaletteLandingBreadcrumbs({
  items,
}: PaletteLandingBreadcrumbsProps) {
  const handleHomeClick = useLandingHomeLinkReset();

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <Fragment key={item.href}>
              <BreadcrumbItem>
                {isCurrent ? (
                  <BreadcrumbPage>{item.name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    render={
                      <Link
                        href={item.href}
                        onClick={item.href === "/" ? handleHomeClick : undefined}
                      />
                    }
                  >
                    {item.name}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isCurrent && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
