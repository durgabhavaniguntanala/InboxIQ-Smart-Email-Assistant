import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Search, Sun, Moon, LogOut, X, SlidersHorizontal } from "lucide-react";import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "@/components/theme-provider";
import { categoryFilters } from "@/data/dashboard";
import { cn } from "@/lib/utils";

interface DashboardNavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (value: string) => void;
}

/**
 * Top navigation bar for the Dashboard.
 * Contains logo, search, category filter, theme toggle, avatar and logout.
 */
export function DashboardNavbar({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
}: DashboardNavbarProps) {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/60 backdrop-blur-sm border-b border-border"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-3">
          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
              <Mail className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden sm:inline text-lg font-bold tracking-tight text-foreground">
              InboxIQ
            </span>
          </button>

          {/* Search bar (desktop) */}
          <div className="hidden md:flex flex-1 max-w-md ml-2">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by company, sender or subject..."
                className="pl-9 rounded-xl bg-muted/40 border-border focus-visible:bg-background"
              />
            </div>
          </div>

          {/* Category filter (desktop) */}
          <div className="hidden lg:flex shrink-0">
            <Select value={activeCategory} onValueChange={onCategoryChange}>
              <SelectTrigger className="w-[160px] rounded-xl bg-muted/40 border-border gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {categoryFilters.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 ml-auto">
            {/* Mobile search toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-xl"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Search"
            >
              {mobileSearchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>

            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Avatar */}
            <Avatar className="h-9 w-9 border-2 border-border cursor-pointer hover:border-primary/40 transition-colors">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                AS
              </AvatarFallback>
            </Avatar>

            {/* Logout */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/")}
              className="hidden sm:flex rounded-xl gap-2 hover:bg-destructive/5 hover:text-destructive hover:border-destructive/40 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="sm:hidden rounded-xl hover:bg-destructive/5 hover:text-destructive"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile search row */}
        {mobileSearchOpen && (
          <div className="md:hidden pb-3 animate-fade-in">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search emails..."
                className="pl-9 rounded-xl bg-muted/40 border-border"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
