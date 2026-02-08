"use client";

import { Job, sampleJobs, jobSources } from "@/lib/jobs-data";
import { JobCard } from "@/components/job-card";
import { SearchBar } from "@/components/search-bar";
import { CategoryPills } from "@/components/category-pills";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, Flame, Clock, Wifi, WifiOff, RefreshCw } from "lucide-react";
import { useJobs } from "@/hooks/use-jobs";

interface HomeTabProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  savedJobs: string[];
  onToggleSave: (jobId: string) => void;
  onViewDetails: (job: Job) => void;
  onFilterClick: () => void;
}

export function HomeTab({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  savedJobs,
  onToggleSave,
  onViewDetails,
  onFilterClick,
}: HomeTabProps) {
  // Fetch real jobs from API
  const { jobs: liveJobs, isLoading, isLive, message, refresh } = useJobs({
    query: searchQuery || "jobs",
    location: "India",
  });

  // Combine live jobs with sample jobs for fallback
  const allJobs = liveJobs.length > 0 ? liveJobs : sampleJobs;

  const filteredJobs = allJobs.filter((job) => {
    const matchesSearch =
      searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === "all" || job.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const trendingJobs = filteredJobs.filter((j) => j.applicants && j.applicants > 200);
  const recentJobs = filteredJobs.filter((j) => j.postedDate?.includes("day") || j.postedDate?.includes("Today") || j.postedDate?.includes("week"));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">
          Find Your Dream Job
        </h1>
        <p className="text-muted-foreground">
          {sampleJobs.length.toLocaleString()}+ jobs from top Indian portals
        </p>
      </div>

      {/* Live Status Indicator */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {jobSources.slice(0, 3).map((source) => (
            <Badge
              key={source.id}
              variant="outline"
              className="text-xs"
              style={{ borderColor: source.color, color: source.color }}
            >
              {source.name}
            </Badge>
          ))}
          <Badge variant="outline" className="text-xs">
            +{jobSources.length - 3} more
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          {isLoading ? (
            <Badge variant="secondary" className="text-xs animate-pulse">
              <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
              Loading...
            </Badge>
          ) : isLive ? (
            <Badge className="text-xs bg-green-600">
              <Wifi className="w-3 h-3 mr-1" />
              Live
            </Badge>
          ) : (
            <Badge variant="secondary" className="text-xs">
              <WifiOff className="w-3 h-3 mr-1" />
              Sample
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => refresh()}
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Message Banner */}
      {message && !isLive && (
        <div className="bg-secondary/50 border border-border rounded-lg p-3 text-sm text-muted-foreground">
          {message}
        </div>
      )}

      {/* Search */}
      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        onFilterClick={onFilterClick}
      />

      {/* Categories */}
      <CategoryPills
        selected={selectedCategory}
        onSelect={onCategoryChange}
      />

      {/* Trending Jobs */}
      {trendingJobs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" />
            <h2 className="font-semibold">Trending Jobs</h2>
            <Badge variant="secondary" className="text-xs">
              {trendingJobs.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {trendingJobs.slice(0, 3).map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={savedJobs.includes(job.id)}
                onToggleSave={onToggleSave}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>
      )}

      {/* Recent Jobs */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h2 className="font-semibold">Recent Jobs</h2>
          <Badge variant="secondary" className="text-xs">
            {recentJobs.length}
          </Badge>
        </div>
        <div className="space-y-3">
          {recentJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={onToggleSave}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>

      {/* All Jobs */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-500" />
          <h2 className="font-semibold">All Jobs</h2>
          <Badge variant="secondary" className="text-xs">
            {filteredJobs.length}
          </Badge>
        </div>
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={savedJobs.includes(job.id)}
              onToggleSave={onToggleSave}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
        {filteredJobs.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No jobs found matching your criteria</p>
            <p className="text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
