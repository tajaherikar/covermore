"use client";

import { useEffect, useState } from "react";
import { Policy } from "@/lib/types";
import { getActivePoliciesSortedByStartDate } from "@/lib/utils";
import PolicyCard from "@/components/PolicyCard";
import Pagination from "@/components/Pagination";

const PAGE_SIZE = 3;

export default function MyPoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchPolicies() {
      try {
        const res = await fetch("/api/policies");
        if (!res.ok) throw new Error("Failed to fetch policies");
        const data: Policy[] = await res.json();
        setPolicies(getActivePoliciesSortedByStartDate(data));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    fetchPolicies();
  }, []);

  const totalPages = Math.ceil(policies.length / PAGE_SIZE);
  const paginated = policies.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <main className="min-h-screen bg-[#F1F1F1] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">My Policies</h1>

        {loading && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-2xl bg-gray-200"
              />
            ))}
          </div>
        )}

        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && policies.length === 0 && (
          <p className="text-gray-600">You have no active policies.</p>
        )}

        {!loading && !error && policies.length > 0 && (
          <>
            <ul className="space-y-4" aria-label="Policy list">
              {paginated.map((policy) => (
                <li key={policy.policyNumber}>
                  <PolicyCard policy={policy} />
                </li>
              ))}
            </ul>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </>
        )}
      </div>
    </main>
  );
}
