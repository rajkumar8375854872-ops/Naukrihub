"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { locations, experienceLevels, salaryRanges, jobSources } from "@/lib/jobs-data";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export interface Filters {
  location: string;
  experience: string;
  salary: string;
  sources: string[];
  jobType: string;
}

interface FilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onReset: () => void;
}

const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship", "Remote"];

export function FilterSheet({
  open,
  onOpenChange,
  filters,
  onFiltersChange,
  onReset,
}: FilterSheetProps) {
  const updateFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleSource = (sourceId: string) => {
    const newSources = filters.sources.includes(sourceId)
      ? filters.sources.filter((s) => s !== sourceId)
      : [...filters.sources, sourceId];
    updateFilter("sources", newSources);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
        <SheetHeader className="flex flex-row items-center justify-between pb-4 border-b border-border">
          <SheetTitle>Filter Jobs</SheetTitle>
          <Button variant="ghost" size="sm" onClick={onReset}>
            Reset All
          </Button>
        </SheetHeader>

        <div className="overflow-y-auto h-[calc(100%-120px)] py-4 space-y-6">
          {/* Location */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Location</Label>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <button
                  key={loc}
                  onClick={() => updateFilter("location", loc)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm transition-colors",
                    filters.location === loc
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Experience Level</Label>
            <div className="flex flex-wrap gap-2">
              {experienceLevels.map((exp) => (
                <button
                  key={exp}
                  onClick={() => updateFilter("experience", exp)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm transition-colors",
                    filters.experience === exp
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {exp}
                </button>
              ))}
            </div>
          </div>

          {/* Salary */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Salary Range</Label>
            <div className="flex flex-wrap gap-2">
              {salaryRanges.map((sal) => (
                <button
                  key={sal}
                  onClick={() => updateFilter("salary", sal)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm transition-colors",
                    filters.salary === sal
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {sal}
                </button>
              ))}
            </div>
          </div>

          {/* Job Type */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Job Type</Label>
            <div className="flex flex-wrap gap-2">
              {jobTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => updateFilter("jobType", type)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm transition-colors",
                    filters.jobType === type
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Job Sources */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Job Sources</Label>
            <div className="flex flex-wrap gap-2">
              {jobSources.map((source) => (
                <button
                  key={source.id}
                  onClick={() => toggleSource(source.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm transition-colors flex items-center gap-1",
                    filters.sources.includes(source.id)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: source.color }}
                  />
                  {source.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
          <Button className="w-full" onClick={() => onOpenChange(false)}>
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
