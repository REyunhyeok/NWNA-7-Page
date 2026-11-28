import { Heart } from "lucide-react";
import SubmitButton from "@/components/SubmitButton";
import { cn } from "@/lib/utils";

export default function LikeButton({ action, liked, count }: { action: () => Promise<void>; liked: boolean; count: number }) {
  return (
    <form action={action}>
      <SubmitButton
        pendingText="…"
        ariaLabel={liked ? `좋아요 취소 (현재 ${count})` : `좋아요 (현재 ${count})`}
        className={cn("btn border", liked ? "border-like/30 bg-like-soft text-like" : "border-border bg-surface text-foreground hover:border-like/40 hover:text-like")}
      >
        <Heart className={cn("h-4 w-4", liked && "fill-current")} aria-hidden />
        좋아요 <span className="tabular-nums">{count}</span>
      </SubmitButton>
    </form>
  );
}
