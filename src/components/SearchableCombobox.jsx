import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, X } from "lucide-react";

function normalizeOptions(options = []) {
  if (!options.length) return [];
  if (typeof options[0] === "string") {
    return options.map((item) => ({ value: item, label: item, group: undefined }));
  }
  return options.map((item) => ({
    value: item.value,
    label: item.label ?? item.value,
    group: item.group,
  }));
}

const VARIANTS = {
  hero: {
    wrapper: "relative w-full",
    input:
      "h-10 lg:h-14 w-full rounded-xl border border-transparent bg-white/95 px-4 pr-10 text-[15px] text-slate-800 shadow-sm placeholder:text-slate-400 transition-all duration-200 focus:border-white focus:bg-white focus:outline-none focus:ring-2 focus:ring-white/40 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-slate-600 dark:focus:ring-slate-500/40",
    panel:
      "combobox-panel fixed z-[9999] overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-12px_rgba(15,25,65,0.35)] dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40",
    option: "text-slate-700 dark:text-slate-200",
    optionActive: "bg-[#2175d9]/10 text-[#194a89] dark:bg-blue-500/20 dark:text-blue-100",
    group: "text-slate-400 dark:text-slate-500",
    empty: "text-slate-500 dark:text-slate-400",
    chevron: "text-slate-400 dark:text-slate-500",
    clear: "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300",
  },
  default: {
    wrapper: "relative w-full",
    input:
      "h-11 w-full rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 transition-all duration-200 focus:border-[#2175d9]/50 focus:outline-none focus:ring-2 focus:ring-[#2175d9]/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500/50 dark:focus:ring-blue-500/20",
    panel:
      "combobox-panel fixed z-[9999] overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-12px_rgba(15,25,65,0.25)] dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40",
    option: "text-slate-700 dark:text-slate-200",
    optionActive: "bg-[#2175d9]/10 text-[#194a89] dark:bg-blue-500/20 dark:text-blue-100",
    group: "text-slate-400 dark:text-slate-500",
    empty: "text-slate-500 dark:text-slate-400",
    chevron: "text-slate-400 dark:text-slate-500",
    clear: "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300",
  },
  compact: {
    wrapper: "relative w-full",
    input:
      "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-200 focus:border-[#2175d9]/50 focus:outline-none focus:ring-2 focus:ring-[#2175d9]/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500",
    panel:
      "combobox-panel fixed z-[9999] overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900",
    option: "text-slate-700 dark:text-slate-200",
    optionActive: "bg-[#2175d9]/10 text-[#194a89] dark:bg-blue-500/20 dark:text-blue-100",
    group: "text-slate-400 dark:text-slate-500",
    empty: "text-slate-500 dark:text-slate-400",
    chevron: "text-slate-400 dark:text-slate-500",
    clear: "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300",
  },
};

export default function SearchableCombobox({
  id: idProp,
  label,
  labelClassName = "block text-sm font-medium text-slate-600 mb-2 dark:text-slate-300",
  value = "",
  onChange,
  options = [],
  placeholder = "Search or select…",
  allowCustom = true,
  clearable = true,
  variant = "default",
  disabled = false,
  onEnter,
  emptyMessage = "No matches found",
  listMaxHeight = "max-h-64",
}) {
  const autoId = useId();
  const inputId = idProp || `combobox-${autoId}`;
  const listboxId = `${inputId}-listbox`;
  const styles = VARIANTS[variant] || VARIANTS.default;

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const panelRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [panelStyle, setPanelStyle] = useState({ top: 0, left: 0, width: 0 });

  const panelGap = variant === "compact" ? 6 : 8;

  const updatePanelPosition = useCallback(() => {
    if (!inputRef.current) return;
    const rect = inputRef.current.getBoundingClientRect();
    setPanelStyle({
      top: rect.bottom + panelGap,
      left: rect.left,
      width: rect.width,
    });
  }, [panelGap]);

  const normalized = useMemo(() => normalizeOptions(options), [options]);

  const selected = useMemo(
    () => normalized.find((opt) => opt.value === value),
    [normalized, value],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        (opt.group || "").toLowerCase().includes(q),
    );
  }, [normalized, query]);

  const selectedIndex = useMemo(
    () => Math.max(filtered.findIndex((opt) => opt.value === value), 0),
    [filtered, value],
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setHighlightIndex(0);
  }, []);

  const openDropdown = useCallback(() => {
    if (disabled) return;
    if (inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      setPanelStyle({
        top: rect.bottom + panelGap,
        left: rect.left,
        width: rect.width,
      });
    }
    setQuery("");
    setHighlightIndex(selectedIndex);
    setOpen(true);
  }, [disabled, panelGap, selectedIndex]);

  const selectOption = useCallback(
    (opt) => {
      onChange?.(opt.value);
      close();
      inputRef.current?.blur();
    },
    [close, onChange],
  );

  const applyCustom = useCallback(() => {
    const next = query.trim();
    if (!next && !allowCustom) return;
    onChange?.(next);
    close();
  }, [allowCustom, close, onChange, query]);

  useEffect(() => {
    setHighlightIndex(0);
  }, [query, filtered.length]);

  useEffect(() => {
    if (!open) return undefined;
    updatePanelPosition();
    const onScrollOrResize = () => updatePanelPosition();
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open, updatePanelPosition]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (containerRef.current?.contains(event.target)) return;
      if (panelRef.current?.contains(event.target)) return;
      close();
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [close, open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const active = listRef.current.querySelector('[data-active="true"]');
    active?.scrollIntoView({ block: "nearest" });
  }, [highlightIndex, open]);

  const handleKeyDown = (event) => {
    if (disabled) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) {
          openDropdown();
          return;
        }
        setHighlightIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) {
          openDropdown();
          return;
        }
        setHighlightIndex((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
        event.preventDefault();
        if (open && filtered[highlightIndex]) {
          selectOption(filtered[highlightIndex]);
        } else if (allowCustom && query.trim()) {
          applyCustom();
          onEnter?.();
        } else {
          onEnter?.();
        }
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
      case "Tab":
        close();
        break;
      default:
        break;
    }
  };

  const displayValue = open
    ? query || selected?.label || value || ""
    : selected?.label || value || "";

  let lastGroup = null;

  const dropdownPanel =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={panelRef}
            data-combobox-portal="true"
            className={styles.panel}
            style={{
              top: panelStyle.top,
              left: panelStyle.left,
              width: panelStyle.width,
            }}
          >
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              className={`${listMaxHeight} overflow-y-auto py-1.5 scrollbar-hide`}
            >
              {filtered.length === 0 ? (
                <li className={`px-3.5 py-3 text-sm ${styles.empty}`} role="presentation">
                  {emptyMessage}
                  {allowCustom && query.trim() ? (
                    <button
                      type="button"
                      className="mt-2 block w-full rounded-lg border border-dashed border-slate-200 px-3 py-2 text-left text-sm font-medium text-[#194a89] hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={applyCustom}
                    >
                      Use &ldquo;{query.trim()}&rdquo;
                    </button>
                  ) : null}
                </li>
              ) : (
                filtered.map((opt, index) => {
                  const showGroup = opt.group && opt.group !== lastGroup;
                  if (showGroup) lastGroup = opt.group;
                  const isActive = index === highlightIndex;
                  const isSelected = opt.value === value;

                  return (
                    <li key={`${opt.group || "g"}-${opt.value}-${index}`} role="presentation">
                      {showGroup ? (
                        <div
                          className={`px-3.5 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider ${styles.group}`}
                        >
                          {opt.group}
                        </div>
                      ) : null}
                      <button
                        type="button"
                        id={`${listboxId}-opt-${index}`}
                        role="option"
                        aria-selected={isSelected}
                        data-active={isActive ? "true" : undefined}
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseEnter={() => setHighlightIndex(index)}
                        onClick={() => selectOption(opt)}
                        className={`flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm transition-colors duration-100 ${styles.option} ${isActive ? styles.optionActive : "hover:bg-slate-50 dark:hover:bg-slate-800/80"}`}
                      >
                        <span className="truncate">{opt.label}</span>
                        {isSelected ? (
                          <Check size={15} className="shrink-0 text-[#2175d9] dark:text-blue-400" />
                        ) : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className={styles.wrapper} ref={containerRef}>
      {label ? (
        <label htmlFor={inputId} className={labelClassName}>
          {label}
        </label>
      ) : null}

      <div className="relative">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={
            open && filtered[highlightIndex]
              ? `${listboxId}-opt-${highlightIndex}`
              : undefined
          }
          disabled={disabled}
          value={displayValue}
          placeholder={placeholder}
          onFocus={openDropdown}
          onClick={openDropdown}
          onChange={(event) => {
            setQuery(event.target.value);
            if (!open) setOpen(true);
            if (allowCustom) onChange?.(event.target.value);
          }}
          onKeyDown={handleKeyDown}
          className={styles.input}
          autoComplete="off"
        />

        <div className="absolute inset-y-0 right-0 flex items-center gap-0.5 pr-2.5">
          {clearable && (value || query) ? (
            <button
              type="button"
              tabIndex={-1}
              aria-label="Clear selection"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                onChange?.("");
                setQuery("");
                close();
                inputRef.current?.focus();
              }}
              className={`rounded-md p-1 transition-colors ${styles.clear}`}
            >
              <X size={15} strokeWidth={2} />
            </button>
          ) : null}
          <ChevronDown
            size={16}
            className={`pointer-events-none transition-transform duration-200 ${styles.chevron} ${open ? "rotate-180" : ""}`}
            aria-hidden
          />
        </div>

        {dropdownPanel}
      </div>
    </div>
  );
}
