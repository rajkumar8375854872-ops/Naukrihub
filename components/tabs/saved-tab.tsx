"use client";

import { Job, sampleJobs } from "@/lib/jobs-data";
import { JobCard } from "@/components/job-card";
import { Bookmark } from "lucide-react";

interface SavedTabProps {
  savedJobs: string[];
  onToggleSave: (jobId: string) => void;
  onViewDetails: (job: Job) => void;
}

export function SavedTab({
  savedJobs,
  onToggleSave,
  onViewDetails,
}: SavedTabProps) {
  const savedJobsList = sampleJobs.filter((job) => savedJobs.includes(job.id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">Saved Jobs</h1>
        <p className="text-muted-foreground">
          {savedJobsList.length} jobs saved
        </p>
      </div>

      {/* Saved Jobs List */}
      {savedJobsList.length > 0 ? (
        <div className="space-y-3">
          {savedJobsList.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={true}
              onToggleSave={onToggleSave}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
            <Bookmark className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-2">No saved jobs yet</h3>
          <p className="text-muted-foreground text-sm max-w-xs">
            Save jobs you are interested in by tapping the bookmark icon on any job card
          </p>
        </div>
      )}
    </div>
  );
}
