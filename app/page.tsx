"use client";

import { useState, useEffect } from "react";
import { Job } from "@/lib/jobs-data";
import { BottomNav, Tab } from "@/components/bottom-nav";
import { HomeTab } from "@/components/tabs/home-tab";
import { SearchTab } from "@/components/tabs/search-tab";
import { SavedTab } from "@/components/tabs/saved-tab";
import { CompaniesTab } from "@/components/tabs/companies-tab";
import { ProfileTab } from "@/components/tabs/profile-tab";
import { FilterSheet, Filters } from "@/components/filter-sheet";
import { JobDetailsSheet } from "@/components/job-details-sheet";

const defaultFilters: Filters = {
  location: "All India",
  experience: "",
  salary: "Any",
  sources: [],
  jobType: "All",
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showJobDetails, setShowJobDetails] = useState(false);

  // Load saved jobs from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("savedJobs");
    if (saved) {
      setSavedJobs(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage when savedJobs changes
  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const handleToggleSave = (jobId: string) => {
    setSavedJobs((prev) =>
      prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId]
    );
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setShowJobDetails(true);
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <div className="max-w-lg mx-auto p-4">
        {activeTab === "home" && (
          <HomeTab
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            savedJobs={savedJobs}
            onToggleSave={handleToggleSave}
            onViewDetails={handleViewDetails}
            onFilterClick={() => setShowFilters(true)}
          />
        )}

        {activeTab === "search" && (
          <SearchTab
            savedJobs={savedJobs}
            onToggleSave={handleToggleSave}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeTab === "saved" && (
          <SavedTab
            savedJobs={savedJobs}
            onToggleSave={handleToggleSave}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeTab === "companies" && <CompaniesTab />}

        {activeTab === "profile" && <ProfileTab savedCount={savedJobs.length} />}
      </div>

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedJobs.length}
      />

      <FilterSheet
        open={showFilters}
        onOpenChange={setShowFilters}
        filters={filters}
        onFiltersChange={setFilters}
        onReset={handleResetFilters}
      />

      <JobDetailsSheet
        job={selectedJob}
        open={showJobDetails}
        onOpenChange={setShowJobDetails}
        isSaved={selectedJob ? savedJobs.includes(selectedJob.id) : false}
        onToggleSave={handleToggleSave}
      />
    </main>
  );
}
