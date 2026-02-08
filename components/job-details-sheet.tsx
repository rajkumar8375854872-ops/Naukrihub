"use client";

import { Job, jobSources } from "@/lib/jobs-data";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  Share2,
  Building2,
} from "lucide-react";

interface JobDetailsSheetProps {
  job: Job | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isSaved: boolean;
  onToggleSave: (jobId: string) => void;
}

export function JobDetailsSheet({
  job,
  open,
  onOpenChange,
  isSaved,
  onToggleSave,
}: JobDetailsSheetProps) {
  if (!job) return null;

  const source = jobSources.find((s) => s.id === job.source);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${job.title} at ${job.company}`,
          text: `Check out this job: ${job.title} at ${job.company} - ${job.location}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl">
        <SheetHeader className="pb-4 border-b border-border">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <SheetTitle className="text-xl text-left">{job.title}</SheetTitle>
                {job.isVerified && (
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                )}
              </div>
              <p className="text-muted-foreground">{job.company}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onToggleSave(job.id)}
            >
              {isSaved ? (
                <BookmarkCheck className="w-4 h-4 text-primary" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </Button>
            <Button variant="outline" size="icon" onClick={handleShare}>
              <Share2 className="w-4 h-4" />
            </Button>
            {source && (
              <span
                className="text-xs px-3 py-1.5 rounded-full ml-auto"
                style={{
                  backgroundColor: `${source.color}20`,
                  color: source.color,
                }}
              >
                via {source.name}
              </span>
            )}
          </div>
        </SheetHeader>

        <div className="overflow-y-auto h-[calc(100%-180px)] py-4 space-y-6">
          {/* Key Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium">{job.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
              <Briefcase className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Experience</p>
                <p className="text-sm font-medium">{job.experience}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
              <IndianRupee className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Salary</p>
                <p className="text-sm font-medium">{job.salary}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
              <Building2 className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Job Type</p>
                <p className="text-sm font-medium">{job.type}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              Posted {job.postedDate}
            </span>
            {job.applicants && (
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {job.applicants.toLocaleString()} applicants
              </span>
            )}
          </div>

          {/* Skills */}
          <div className="space-y-3">
            <h4 className="font-medium">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h4 className="font-medium">Job Description</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {job.description}
            </p>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
              <p>
                <strong className="text-foreground">Responsibilities:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Design, develop, and maintain high-quality software solutions</li>
                <li>Collaborate with cross-functional teams to define and implement new features</li>
                <li>Participate in code reviews and maintain coding standards</li>
                <li>Troubleshoot and debug applications</li>
                <li>Stay updated with emerging technologies and industry trends</li>
              </ul>
              <p className="pt-2">
                <strong className="text-foreground">Requirements:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Bachelor's degree in Computer Science or related field</li>
                <li>Strong problem-solving and analytical skills</li>
                <li>Excellent communication and teamwork abilities</li>
                <li>Experience with the listed technologies is preferred</li>
              </ul>
            </div>
          </div>

          {/* About Company */}
          <div className="space-y-3 p-4 bg-secondary rounded-lg">
            <h4 className="font-medium">About {job.company}</h4>
            <p className="text-sm text-muted-foreground">
              {job.company} is a leading organization in its industry, known for innovation 
              and employee-centric culture. Join thousands of professionals who have built 
              successful careers here.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
          <Button
            className="w-full"
            size="lg"
            onClick={() => window.open(job.applyUrl, "_blank")}
          >
            Apply Now
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
