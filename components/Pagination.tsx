"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Props {
  totalPages: number;
  currentPage: number;
}

export default function Pagination({ totalPages, currentPage }: Props) {
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center mt-10 gap-2">
      {pages.map((page) => {
        const href =
          search.length > 0
            ? `/?search=${search}&page=${page}`
            : `/?page=${page}`;

        return (
          <Link
            key={page}
            href={href}
            scroll={true} // importante
            replace={false} // importante
            className={`px-4 py-2 rounded border ${
              currentPage === page
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {page}
          </Link>
        );
      })}
    </div>
  );
}
