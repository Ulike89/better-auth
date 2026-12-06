'use client';

import { authClient } from "@/lib/auth-client";
import { Loading } from "./Loading";
import Image from "next/image";

export const UserEmailInformation = () => {
  const { data: session, isPending, error } = authClient.useSession()

  if (isPending) return <Loading />

  if (error) return <div>Error encontrado {error.message}</div>

  if (!session) return <div>Sesión no encontrada</div>

  return (
    <div className="shrink-0 text-right flex flex-row">
      <div className="pr-2">
        <Image className="rounded-full" src={session.user.image || ""} alt="avatar" height={50} width={50} />
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
          {session.user.name}
        </p>
        <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
          {session.user.email}
        </p>
      </div>
    </div>
  );
};
