"use client";

import { Company } from "@/lib/jobs-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Star, Briefcase } from "lucide-react";

interface CompanyCardProps {
  company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Card className="p-4 hover:border-primary/50 transition-all cursor-pointer">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-xl font-bold text-primary">
            {company.name.charAt(0)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{company.name}</h3>
          <p className="text-sm text-muted-foreground">{company.industry}</p>
          
          <div className="flex flex-wrap gap-2 mt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {company.location}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {company.employees}
            </span>
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-medium">{company.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({company.reviews.toLocaleString()} reviews)
              </span>
            </div>
            <Badge variant="secondary" className="text-xs">
              <Briefcase className="w-3 h-3 mr-1" />
              {company.openPositions} jobs
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}
