import { AuthForm } from "@/components/AuthForm";

export default async function RegisterPage({ searchParams }: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return <AuthForm mode="register" returnToRefund={(await searchParams).next === "refund"} />;
}
