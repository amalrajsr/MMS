import { useId, useLayoutEffect, useRef, useState } from "react";

export default function Dropdown({
  label,
  hideLabel,
  value,
  onChange,
  options,
}) {
  const id = useId();
  const trigger = useRef(null);
  const menu = useRef(null);
  const search = useRef({ text: "", time: 0 });
  const selected = Math.max(
    0,
    options.findIndex(([key]) => key === value),
  );
  const [active, setActive] = useState(null);
  const open = active !== null;

  useLayoutEffect(() => {
    if (!open) return;
    const button = trigger.current;
    const list = menu.current;
    const dialog = button.closest("dialog");
    function position() {
      const bounds = button.getBoundingClientRect();
      const container = dialog?.getBoundingClientRect();
      const above =
        bounds.top -
        (container?.top ?? document.querySelector("header").offsetHeight);
      const below = (container?.bottom ?? window.innerHeight) - bounds.bottom;
      const up = below < list.scrollHeight + 14 && above > below;
      list.classList.toggle("above", up);
      list.style.maxHeight =
        Math.min(340, Math.max(60, (up ? above : below) - 14)) + "px";
    }
    function dismiss(e) {
      if (!button.contains(e.target) && !list.contains(e.target))
        setActive(null);
    }
    position();
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position);
    dialog?.addEventListener("scroll", position);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
      dialog?.removeEventListener("scroll", position);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (open)
      menu.current.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function choose(index) {
    onChange(options[index][0]);
    setActive(null);
    trigger.current.focus({ preventScroll: true });
  }

  function keyDown(e) {
    const last = options.length - 1;
    switch (e.key) {
      case "Escape":
        if (!open) return;
        setActive(null);
        break;
      case "Enter":
      case " ":
        if (open) choose(active);
        else setActive(selected);
        break;
      case "ArrowDown":
        setActive(Math.min(last, (active ?? selected) + 1));
        break;
      case "ArrowUp":
        setActive(Math.max(0, (active ?? selected) - 1));
        break;
      case "Home":
        setActive(0);
        break;
      case "End":
        setActive(last);
        break;
      default: {
        if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
        const { time, text } = search.current;
        const query =
          (e.timeStamp - time < 600 ? text : "") + e.key.toLowerCase();
        search.current = { time: e.timeStamp, text: query };
        const match = options.findIndex(([, name]) =>
          name.toLowerCase().startsWith(query),
        );
        if (match >= 0) setActive(match);
      }
    }
    e.preventDefault();
  }

  return (
    <div className="dropdown">
      {!hideLabel && <label htmlFor={id}>{label}</label>}
      <button
        id={id}
        type="button"
        ref={trigger}
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? id + "-menu" : undefined}
        aria-activedescendant={open ? id + "-" + active : undefined}
        onBlur={() => setActive(null)}
        onClick={() => {
          trigger.current.focus({ preventScroll: true });
          setActive(open ? null : selected);
        }}
        onKeyDown={keyDown}
      >
        <span>{options[selected][1]}</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path d="M3 6l5 5 5-5" />
        </svg>
      </button>
      {open && (
        <div
          id={id + "-menu"}
          role="listbox"
          aria-label={label}
          ref={menu}
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map(([key, name], index) => (
            <div
              key={key}
              role="option"
              id={id + "-" + index}
              aria-selected={index === selected}
              data-active={index === active}
              onClick={() => choose(index)}
            >
              {name}
              {index === selected && <span aria-hidden="true">✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
