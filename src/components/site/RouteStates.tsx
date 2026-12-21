import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-xl font-bold">این صفحه بارگذاری نشد</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        مشکلی پیش آمده است. لطفاً دوباره تلاش کنید.
      </p>
      <Button
        className="mt-6"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        تلاش دوباره
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-strong">۴۰۴</p>
      <h1 className="mt-4 text-xl font-bold">صفحه مورد نظر پیدا نشد</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        ممکن است نشانی اشتباه باشد یا صفحه جابه‌جا شده باشد.
      </p>
      <Button asChild className="mt-6">
        <Link to="/">بازگشت به صفحه اصلی</Link>
      </Button>
    </div>
  );
}
