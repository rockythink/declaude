import { AuthForm } from "@/components/AuthForm";

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return <AuthForm mode="login" returnToRefund={(await searchParams).next === "refund"} />;
}
