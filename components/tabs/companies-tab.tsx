"use client";

import { useState } from "react";
import { sampleCompanies } from "@/lib/jobs-data";
import { CompanyCard } from "@/components/company-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Building2 } from "lucide-react";

const industries = [
  "All",
  "IT Services",
  "E-commerce",
  "Technology",
  "Banking & Finance",
];

export function CompaniesTab() {
  const [search, setSearch] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const filteredCompanies = sampleCompanies.filter((company) => {
    const matchesSearch =
      search === "" ||
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.industry.toLowerCase().includes(search.toLowerCase());

    const matchesIndustry =
      selectedIndustry === "All" || company.industry === selectedIndustry;

    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">Top Companies</h1>
        <p className="text-muted-foreground">
          Explore {sampleCompanies.length}+ companies hiring in India
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-secondary border-border"
        />
      </div>

      {/* Industry Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {industries.map((industry) => (
          <button
            key={industry}
            onClick={() => setSelectedIndustry(industry)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedIndustry === industry
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {industry}
          </button>
        ))}
      </div>

      {/* Companies List */}
      {filteredCompanies.length > 0 ? (
        <div className="space-y-3">
          {filteredCompanies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
            <Building2 className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-2">No companies found</h3>
          <p className="text-muted-foreground text-sm">
            Try a different search term
          </p>
        </div>
      )}
    </div>
  );
}
