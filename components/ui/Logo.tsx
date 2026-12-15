import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/config/site";

export function Logo({
  tone = "dark",
  height = 30,
  href = "/",
}: {
  tone?: "dark" | "light";
  height?: number;
  href?: string;
}) {
  return (
    <Link href={href} className="inline-flex" aria-label={SITE.name}>
      <Image
        src={tone === "dark" ? SITE.logo.dark : SITE.logo.light}
        alt={SITE.name}
        width={3300}
        height={562}
        priority
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
