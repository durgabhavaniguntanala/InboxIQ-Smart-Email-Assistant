import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Search,
  Sun,
  Moon,
  LogOut,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { categoryFilters } from "./dashboard-data";
import { cn } from "@/lib/utils";

interface DashboardNavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: string;
  onCategoryChange: (value: string) => void;
}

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
        "sticky top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-lg shadow-black/[0.03]"
          : "bg-background/40 backdrop-blur-md border-b border-border/40"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-3">
          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-purple-500/40">
              <Mail className="h-5 w-5 text-white" />
            </div>
            <span className="hidden sm:inline text-lg font-bold tracking-tight text-foreground">
              InboxIQ
            </span>
          </button>

          {/* Search bar (desktop) */}
          <div className="hidden md:flex flex-1 max-w-md ml-2">
            <div className="relative w-full group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none transition-colors group-focus-within:text-primary" />
              <Input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by company, sender or subject..."
                className={cn(
                  "pl-10 rounded-full bg-muted/40 backdrop-blur-md border-border/60",
                  "shadow-sm transition-all duration-300",
                  "focus-visible:bg-background focus-visible:shadow-md focus-visible:border-primary/40"
                )}
              />
            </div>
          </div>

          {/* Category filter (desktop) */}
          <div className="hidden lg:flex shrink-0">
            <Select value={activeCategory} onValueChange={onCategoryChange}>
              <SelectTrigger className="w-[160px] rounded-full bg-muted/40 backdrop-blur-md border-border/60 gap-2 shadow-sm hover:shadow-md transition-all duration-300">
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
              className="md:hidden rounded-xl hover:bg-accent transition-colors"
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
              className="rounded-xl hover:bg-accent transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Avatar */}
            <Avatar className="h-9 w-9 border-2 border-border cursor-pointer hover:border-primary/40 hover:scale-105 transition-all duration-300">
              <AvatarFallback className="bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 text-white text-sm font-semibold">
                AS
              </AvatarFallback>
            </Avatar>

            {/* Logout */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/")}
              className="hidden sm:flex rounded-xl gap-2 hover:bg-destructive/5 hover:text-destructive hover:border-destructive/40 transition-all duration-300"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="sm:hidden rounded-xl hover:bg-destructive/5 hover:text-destructive transition-colors"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile search row */}
        {mobileSearchOpen && (
          <div className="md:hidden pb-3 animate-fade-in">
            <div className="relative w-full group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search emails..."
                className="pl-10 rounded-full bg-muted/40 backdrop-blur-md border-border/60 shadow-sm"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
