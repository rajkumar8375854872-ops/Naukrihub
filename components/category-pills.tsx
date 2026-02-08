"use client";

import React from "react"

import { categories } from "@/lib/jobs-data";
import { cn } from "@/lib/utils";
import {
  Briefcase,
  Code,
  Building2,
  GraduationCap,
  TrendingUp,
  Landmark,
  Heart,
  Settings,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  briefcase: <Briefcase className="w-4 h-4" />,
  code: <Code className="w-4 h-4" />,
  building: <Building2 className="w-4 h-4" />,
  graduation: <GraduationCap className="w-4 h-4" />,
  trending: <TrendingUp className="w-4 h-4" />,
  bank: <Landmark className="w-4 h-4" />,
  heart: <Heart className="w-4 h-4" />,
  settings: <Settings className="w-4 h-4" />,
};

interface CategoryPillsProps {
  selected: string;
  onSelect: (category: string) => void;
}

export function CategoryPills({ selected, onSelect }: CategoryPillsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
            selected === category.id
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          {iconMap[category.icon]}
          {category.name}
        </button>
      ))}
    </div>
  );
}
