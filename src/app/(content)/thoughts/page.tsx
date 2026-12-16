import Link from "next/link";

import { getAllPosts } from "@/lib/api";
import { Metadata } from "next";

export default async function Thoughts() {
  const allThoughts = await getAllPosts();
  return (
    <section>
      {allThoughts.map((post) => (
        <div key={post.slug} className="flex flex-wrap items-baseline gap-x-2">
          <Link href={`/thoughts/${post.slug}`}>
            <h3>{post.title}</h3>
          </Link>
          <span className="text-sm whitespace-nowrap">{post.date}</span>
        </div>
      ))}
    </section>
  );
}

export const metadata: Metadata = {
  title: "Thoughts",
  description: "Thoughts",
};
