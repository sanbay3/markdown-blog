// タグの見た目を1か所にまとめた部品。
// 一覧ページでは押せるボタン（as="button"）、記事ページではただのラベル（span）として使う。
export default function Tag({ children, as = "span", active = false, size = "md", onClick }) {
  const sizeClass = size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3.5 py-1 text-sm";
  const colorClass = active
    ? "border-accent bg-accent text-paper"
    : "border-line text-muted";
  const baseClass = `inline-flex items-center rounded-full border ${sizeClass} ${colorClass}`;

  if (as === "button") {
    return (
      <button
        type="button"
        onClick={onClick}
        // aria-pressed: 押されている状態かどうかを読み上げソフトに伝える
        aria-pressed={active}
        className={`${baseClass} cursor-pointer transition-colors ${active ? "" : "hover:border-accent hover:text-accent"}`}
      >
        {children}
      </button>
    );
  }

  return <span className={baseClass}>{children}</span>;
}
