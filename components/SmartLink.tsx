import type { ComponentProps } from "react";

export default function SmartLink({ href, ...props }: ComponentProps<"a">) {
  const external = typeof href === "string" && href.startsWith("http");

  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}