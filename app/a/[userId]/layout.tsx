import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { connection } from "next/server";

import { AccountSidebar } from "@/components/Account/AccountSidebar";
import { AccountContent } from "@/components/Account/AccountContent";
import { requireAccountUser } from "@/lib/auth/account";

export const metadata: Metadata = {
  title: "Account",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

interface AccountLayoutProps {
  children: ReactNode;
  params: Promise<{
    userId: string;
  }>;
}

export default function AccountLayout({
  children,
  params,
}: AccountLayoutProps) {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-x-0 bottom-0 top-14 flex min-h-0 flex-col overflow-hidden lg:flex-row">
          <aside className="hidden h-full w-64 shrink-0 border-r bg-background lg:block" />
          <main className="h-full min-w-0 flex-1 bg-background" />
        </div>
      }
    >
      <AccountLayoutContent params={params}>{children}</AccountLayoutContent>
    </Suspense>
  );
}

async function AccountLayoutContent({ children, params }: AccountLayoutProps) {
  await connection();

  const { userId } = await params;
  const user = await requireAccountUser(userId);

  return (
    <div className="fixed inset-x-0 bottom-0 top-14 flex min-h-0 flex-col overflow-hidden lg:flex-row">
      <Suspense
        fallback={
          <aside className="hidden h-full w-64 shrink-0 border-r bg-background lg:block" />
        }
      >
        <AccountSidebar userId={user.id} />
      </Suspense>

      <AccountContent>{children}</AccountContent>
    </div>
  );
}
