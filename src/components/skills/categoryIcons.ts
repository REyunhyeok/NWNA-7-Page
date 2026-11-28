import { Bot, MessageSquareText, Puzzle, Workflow, Wrench, type LucideIcon } from "lucide-react";
import type { SkillCategory } from "@/lib/validators";

export const CATEGORY_ICONS: Record<SkillCategory, LucideIcon> = {
  PROMPT: MessageSquareText,
  CLAUDE_SKILL: Puzzle,
  AGENT: Bot,
  WORKFLOW: Workflow,
  TOOL: Wrench,
};
