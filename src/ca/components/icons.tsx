import {
  LayoutDashboard, BookOpen, GraduationCap, Award, FileText, StickyNote, Database,
  Archive, RefreshCw, FileStack, ListChecks, Timer, BarChart3, Sparkles, CalendarClock,
  Scale, Landmark, Calculator, ClipboardCheck, Wrench, Bell, Users, Bot, ShieldCheck,
  Receipt, Wallet, Percent, TrendingUp, ArrowDownRight, Activity, LineChart, Coins,
  PiggyBank, Hourglass, PenLine, ArrowLeftRight, BookMarked, HelpCircle, Circle,
  Search, Sun, Moon, Menu, ChevronRight, Bookmark, CheckCircle2,
  AlertTriangle, Globe, Layers, Target, Zap, Flag, Gauge,
  Network, Share2, GitBranch, GitCompare, Clock, Workflow, Brain,
  GitMerge, Filter, Map, Route, Lightbulb, RotateCcw, History,
  BookMarked as BookMarked2, type LucideIcon,
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  LayoutDashboard, BookOpen, GraduationCap, Award, FileText, StickyNote, Database,
  Archive, RefreshCw, FileStack, ListChecks, Timer, BarChart3, Sparkles, CalendarClock,
  Scale, Landmark, Calculator, ClipboardCheck, Wrench, Bell, Users, Bot, ShieldCheck,
  Receipt, Wallet, Percent, TrendingUp, ArrowDownRight, Activity, LineChart, Coins,
  PiggyBank, Hourglass, PenLine, ArrowLeftRight, BookMarked, HelpCircle, Circle,
  Search, Sun, Moon, Menu, ChevronRight, Bookmark, CheckCircle2, AlertTriangle,
  Globe, Layers, Target, Zap, Flag, Gauge,
  Network, Share2, GitBranch, GitCompare, Clock, Workflow, Brain,
  GitMerge, Filter, Map, Route, Lightbulb, RotateCcw, History,
  BookMarked2,
};

export function Icon({ name, className, size = 18 }: { name: string; className?: string; size?: number }) {
  const C = MAP[name] ?? Circle;
  return <C className={className} size={size} />;
}
