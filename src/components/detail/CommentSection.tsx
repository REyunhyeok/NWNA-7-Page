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
      <h2 id="comments" className="flex items-center gap-2 text-lg font-bold"> {title} <span className="tabular-nums text-sm text-tertiary">{comments.length}</span>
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
                    <button type="submit" className="u-bare cursor-pointer text-sm text-tertiary hover:text-danger">
                      삭제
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
