"use client";
import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";

export default function ContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const segments = useSelectedLayoutSegments();
  return (
    <div className="flex flex-col gap-4 justify-center mx-auto">
      <div className="flex flex-wrap">
        <Link href="/" className="">
          home
        </Link>
        {segments.map((segment, i) => (
          <div key={segment} className="min-w-0 break-words">
            {" - "}
            {i === segments.length - 1 ? (
              <span>{segment}</span>
            ) : (
              <Link href={`/${segment}`} className="">
                {segment}
              </Link>
            )}
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}
