import { MessageCircle, Trash2 } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import CommentForm from "@/components/skills/CommentForm";
import { formatDate } from "@/lib/utils";

type C = { id: string; body: string; createdAt: Date; author: { id: string; name: string } };

export default function CommentSection({
  title,
  comments,
  me,
  onAdd,
  onDelete,
  placeholder,
}: {
  title: string;
  comments: C[];
  me: { id: string; role: string };
  onAdd: (fd: FormData) => Promise<void>;
  onDelete: (id: string) => () => Promise<void>;
  placeholder: string;
}) {
  return (
    <section className="mt-12" aria-labelledby="comments">
      <h2 id="comments" className="flex items-center gap-2 text-lg font-bold">
        <MessageCircle className="h-5 w-5 text-primary" aria-hidden /> {title} <span className="tabular-nums text-sm text-tertiary">{comments.length}</span>
      </h2>
      {comments.length === 0 && <p className="mt-4 text-sm text-tertiary">아직 남겨진 글이 없어요. 첫 번째로 남겨보세요.</p>}
      <ul className="mt-4 space-y-3">
        {comments.map((c) => (
          <li key={c.id} className="flex gap-3 rounded-lg border border-border bg-surface p-4">
            <Avatar name={c.author.name} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm">
                  <b>{c.author.name}</b> <span className="tabular-nums text-xs text-tertiary">{formatDate(c.createdAt)}</span>
                </p>
                {(c.author.id === me.id || me.role === "ADMIN") && (
                  <form action={onDelete(c.id)}>
                    <button type="submit" aria-label="댓글 삭제" className="btn-icon h-9 w-9 hover:bg-danger-soft hover:text-danger">
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </form>
                )}
              </div>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <CommentForm action={onAdd} placeholder={placeholder} />
    </section>
  );
}
