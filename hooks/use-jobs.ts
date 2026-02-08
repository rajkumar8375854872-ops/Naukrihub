"use client";

import useSWR from "swr";
import type { Job } from "@/lib/jobs-data";

interface JobsResponse {
  success: boolean;
  jobs: Job[];
  total: number;
  page: number;
  isLive: boolean;
  message?: string;
}

const fetcher = async (url: string): Promise<JobsResponse> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
};

interface UseJobsOptions {
  query?: string;
  location?: string;
  page?: number;
  employment_types?: string;
  date_posted?: string;
  enabled?: boolean;
}

export function useJobs(options: UseJobsOptions = {}) {
  const {
    query = "developer",
    location = "India",
    page = 1,
    employment_types = "",
    date_posted = "all",
    enabled = true,
  } = options;

  const params = new URLSearchParams({
    query,
    location,
    page: page.toString(),
    date_posted,
  });

  if (employment_types) {
    params.set("employment_types", employment_types);
  }

  const { data, error, isLoading, mutate } = useSWR<JobsResponse>(
    enabled ? `/api/jobs?${params}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 60000, // Dedupe requests within 1 minute
    }
  );

  return {
    jobs: data?.jobs || [],
    total: data?.total || 0,
    page: data?.page || 1,
    isLive: data?.isLive || false,
    message: data?.message,
    isLoading,
    error,
    refresh: mutate,
  };
}

export function useSearchJobs() {
  const searchJobs = async (options: UseJobsOptions): Promise<JobsResponse> => {
    const {
      query = "developer",
      location = "India",
      page = 1,
      employment_types = "",
      date_posted = "all",
    } = options;

    const params = new URLSearchParams({
      query,
      location,
      page: page.toString(),
      date_posted,
    });

    if (employment_types) {
      params.set("employment_types", employment_types);
    }

    const res = await fetch(`/api/jobs?${params}`);
    if (!res.ok) throw new Error("Failed to fetch jobs");
    return res.json();
  };

  return { searchJobs };
}
