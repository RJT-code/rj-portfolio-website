import type { ComponentPropsWithoutRef } from "react";

export function Container({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`mx-auto w-full max-w-[90rem] px-5 sm:px-9 lg:px-14 xl:px-20 ${className}`} {...props} />;
}
