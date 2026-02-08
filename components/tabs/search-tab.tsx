"use client";

import { useState, useCallback } from "react";
import { Job, sampleJobs, locations, experienceLevels } from "@/lib/jobs-data";
import { JobCard } from "@/components/job-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, MapPin, Briefcase, X, Wifi, WifiOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSearchJobs } from "@/hooks/use-jobs";

interface SearchTabProps {
  savedJobs: string[];
  onToggleSave: (jobId: string) => void;
  onViewDetails: (job: Job) => void;
}

export function SearchTab({
  savedJobs,
  onToggleSave,
  onViewDetails,
}: SearchTabProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All India");
  const [experience, setExperience] = useState("");
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showExperienceDropdown, setShowExperienceDropdown] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<Job[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");

  const { searchJobs } = useSearchJobs();

  const handleSearch = useCallback(async () => {
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const searchQuery = query || "jobs";
      const searchLocation = location === "All India" ? "India" : location;
      
      const response = await searchJobs({
        query: searchQuery,
        location: searchLocation,
      });

      setSearchResults(response.jobs);
      setIsLive(response.isLive);
      setSearchMessage(response.message || "");
    } catch (error) {
      // Fall back to sample jobs on error
      setSearchResults(sampleJobs);
      setIsLive(false);
      setSearchMessage("Error fetching jobs. Showing sample data.");
    } finally {
      setIsSearching(false);
    }
  }, [query, location, searchJobs]);

  // Filter results based on local criteria
  const results = (searchResults.length > 0 ? searchResults : sampleJobs).filter((job) => {
    const matchesQuery =
      !hasSearched || query === "" ||
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.skills?.some((s) => s.toLowerCase().includes(query.toLowerCase()));

    const matchesLocation =
      location === "All India" || job.location?.toLowerCase().includes(location.toLowerCase());

    const matchesExperience =
      experience === "" ||
      job.experience?.toLowerCase().includes(experience.toLowerCase());

    return matchesQuery && matchesLocation && matchesExperience;
  });

  const popularSearches = [
    "Software Engineer",
    "Data Scientist",
    "Product Manager",
    "Full Stack Developer",
    "DevOps Engineer",
    "UI/UX Designer",
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">Search Jobs</h1>
        <p className="text-muted-foreground">
          Find the perfect opportunity for you
        </p>
      </div>

      {/* Search Form */}
      <div className="space-y-3">
        {/* Job Title/Keywords */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Job title, skills, or company"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 bg-secondary border-border"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Location */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Location"
            value={location}
            readOnly
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
            className="pl-9 bg-secondary border-border cursor-pointer"
          />
          {showLocationDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
              {locations.map((loc) => (
                <button
                  key={loc}
                  onClick={() => {
                    setLocation(loc);
                    setShowLocationDropdown(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors",
                    location === loc && "bg-secondary text-primary"
                  )}
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Experience */}
        <div className="relative">
          <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Experience level"
            value={experience}
            readOnly
            onClick={() => setShowExperienceDropdown(!showExperienceDropdown)}
            className="pl-9 bg-secondary border-border cursor-pointer"
          />
          {showExperienceDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
              {experienceLevels.map((exp) => (
                <button
                  key={exp}
                  onClick={() => {
                    setExperience(exp);
                    setShowExperienceDropdown(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors",
                    experience === exp && "bg-secondary text-primary"
                  )}
                >
                  {exp}
                </button>
              ))}
            </div>
          )}
        </div>

        <Button className="w-full" onClick={handleSearch} disabled={isSearching}>
          {isSearching ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Search Jobs
            </>
          )}
        </Button>
      </div>

      {/* Popular Searches */}
      {!hasSearched && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">
            Popular Searches
          </h3>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((search) => (
              <Badge
                key={search}
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => {
                  setQuery(search);
                  setHasSearched(true);
                }}
              >
                {search}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {hasSearched && (
        <div className="space-y-3">
          {/* Status Banner */}
          {searchMessage && (
            <div className="bg-secondary/50 border border-border rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
              <WifiOff className="w-4 h-4" />
              {searchMessage}
            </div>
          )}

          {/* Results Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">
                {isSearching ? "Searching..." : `${results.length} jobs found`}
              </h3>
              {!isSearching && (
                isLive ? (
                  <Badge className="text-xs bg-green-600">
                    <Wifi className="w-3 h-3 mr-1" />
                    Live
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="text-xs">
                    Sample
                  </Badge>
                )
              )}
            </div>
            {(query || location !== "All India" || experience) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setLocation("All India");
                  setExperience("");
                  setHasSearched(false);
                  setSearchResults([]);
                }}
              >
                Clear all
              </Button>
            )}
          </div>

          {/* Loading Skeleton */}
          {isSearching && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-8 w-8 rounded" />
                  </div>
                  <Skeleton className="h-4 w-32" />
                  <div className="flex gap-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Job Results */}
          {!isSearching && (
            <div className="space-y-3">
              {results.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={savedJobs.includes(job.id)}
                  onToggleSave={onToggleSave}
                  onViewDetails={onViewDetails}
                />
              ))}
              {results.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No jobs found</p>
                  <p className="text-sm mt-1">Try different keywords or filters</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
