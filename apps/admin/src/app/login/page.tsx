import { Suspense } from "react";
import LoginForm from "./login-form";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="login-shell">加载中…</div>}>
      <LoginForm />
    </Suspense>
  );
}
