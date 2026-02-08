"use client";

import { Job, jobSources } from "@/lib/jobs-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MapPin,
  Briefcase,
  IndianRupee,
  Clock,
  Users,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  CheckCircle,
} from "lucide-react";

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSave: (jobId: string) => void;
  onViewDetails: (job: Job) => void;
}

export function JobCard({ job, isSaved, onToggleSave, onViewDetails }: JobCardProps) {
  const source = jobSources.find((s) => s.id === job.source);

  return (
    <Card className="p-4 hover:border-primary/50 transition-all cursor-pointer group">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 
                className="font-semibold text-foreground truncate group-hover:text-primary transition-colors"
                onClick={() => onViewDetails(job)}
              >
                {job.title}
              </h3>
              {job.isVerified && (
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">{job.company}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(job.id);
            }}
          >
            {isSaved ? (
              <BookmarkCheck className="w-4 h-4 text-primary" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="w-3 h-3" />
            {job.experience}
          </span>
          <span className="flex items-center gap-1">
            <IndianRupee className="w-3 h-3" />
            {job.salary}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {job.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{job.skills.length - 3}
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {job.postedDate}
            </span>
            {job.applicants && (
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {job.applicants.toLocaleString()} applied
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {source && (
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ 
                  backgroundColor: `${source.color}20`,
                  color: source.color 
                }}
              >
                {source.name}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 bg-transparent"
            onClick={() => onViewDetails(job)}
          >
            View Details
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation();
              window.open(job.applyUrl, "_blank");
            }}
          >
            Apply Now
            <ExternalLink className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
