import { Search } from "lucide-react";

/** GET 검색 폼. hidden 으로 현재 필터를 유지한다 */
export default function SearchForm({
  action,
  q,
  placeholder,
  hidden = {},
  className = "",
}: {
  action: string;
  q: string;
  placeholder: string;
  hidden?: Record<string, string | undefined>;
  className?: string;
}) {
  return (
    <form action={action} role="search" className={`relative ${className}`}>
      {Object.entries(hidden).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
      <label htmlFor={`${action}-q`} className="sr-only">검색</label>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-tertiary" aria-hidden />
      <input id={`${action}-q`} name="q" type="search" defaultValue={q} placeholder={placeholder} className="input pl-10" />
    </form>
  );
}
