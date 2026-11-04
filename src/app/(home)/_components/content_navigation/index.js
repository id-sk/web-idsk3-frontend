'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const cx = (...classes) => classes.filter(Boolean).join(' ');

const OFFSET = 120;

// Rezerva navyše pri schovaní mobilnej lišty, aby nevykúkal jej tieň
const SHADOW_GAP = 16;

// Odsadenie mobilnej lišty od hornej hrany v stave sticky
const STICKY_TOP = 10;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const getScrollParent = (el) => {
  let node = el?.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = getComputedStyle(node);
    if (/(auto|scroll|overlay)/.test(overflowY) && node.scrollHeight > node.clientHeight) {
      return node;
    }
    node = node.parentElement;
  }
  return window;
};

const getViewport = (sc) =>
  sc === window
    ? {
        top: 0,
        height: window.innerHeight,
        scrollTop: window.scrollY,
        scrollHeight: document.documentElement.scrollHeight,
      }
    : {
        top: sc.getBoundingClientRect().top,
        height: sc.clientHeight,
        scrollTop: sc.scrollTop,
        scrollHeight: sc.scrollHeight,
      };

/* ------------------------------------------------------------------ */
/* Mobilná lišta – pri scrolle dole odíde, pri scrolle hore sa vysunie */
/* ------------------------------------------------------------------ */

const useScrollReveal = (ref, pinnedRef) => {
  const offsetRef = useRef(STICKY_TOP);
  const lockRef = useRef(false);
  const unlockTimerRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const sc = getScrollParent(el);
    const getY = () => Math.max(0, sc === window ? window.scrollY : sc.scrollTop);
    let lastY = getY();
    let frame = null;

    const apply = () => {
      el.style.top = `${offsetRef.current}px`;
    };

    const update = () => {
      frame = null;
      const y = getY();
      const delta = y - lastY;
      lastY = y;

      if (lockRef.current) return;

      if (pinnedRef.current) {
        offsetRef.current = STICKY_TOP; // rozbalené menu sa neschováva
      } else {
        const h = el.offsetHeight + SHADOW_GAP;
        offsetRef.current = Math.min(STICKY_TOP, Math.max(-h, offsetRef.current - delta));
      }
      apply();
    };

    const onScroll = () => {
      if (lockRef.current) {
        lastY = getY();
        clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = setTimeout(() => {
          lockRef.current = false;
        }, 150);
        return;
      }
      if (frame === null) frame = requestAnimationFrame(update);
    };

    sc.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      sc.removeEventListener('scroll', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
      clearTimeout(unlockTimerRef.current);
    };
  }, []);

  // Schová lištu a počas programového scrollu (klik na kotvu) ju nechá schovanú,
  // aby pri scrolle hore nezakryla nadpis sekcie
  const hide = () => {
    const el = ref.current;
    if (!el) return;
    offsetRef.current = -(el.offsetHeight + SHADOW_GAP);
    el.style.top = `${offsetRef.current}px`;
    lockRef.current = true;
    clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(() => {
      lockRef.current = false;
    }, 150);
  };

  return hide;
};

/* ------------------------------------------------------------------ */
/* Aktívna sekcia podľa scrollu                                        */
/* ------------------------------------------------------------------ */

const useActiveSection = (ids, rootRef) => {
  const [activeId, setActiveId] = useState(null);
  const lockRef = useRef(false);
  const unlockTimerRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const key = ids.join(',');

  const releaseLockLater = (ms) => {
    clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(() => {
      lockRef.current = false;
    }, ms);
  };

  useEffect(() => {
    if (!ids.length) {
      setActiveId(null);
      return;
    }

    const sc = getScrollParent(rootRef.current);
    scrollContainerRef.current = sc;
    let frame = null;

    const update = () => {
      frame = null;
      if (lockRef.current) return;

      const vp = getViewport(sc);
      const range = sc === window ? vp.height - vp.top : vp.height;
      const maxScroll = vp.scrollHeight - vp.height;
      const distanceToBottom = Math.max(0, maxScroll - vp.scrollTop);

      const zone = Math.min(range, maxScroll);
      let line = OFFSET;
      if (zone > 0 && distanceToBottom < zone) {
        const progress = 1 - distanceToBottom / zone;
        line = OFFSET + (range - OFFSET) * progress;
      }

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - vp.top <= line) current = id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (lockRef.current) {
        releaseLockLater(150);
        return;
      }
      if (frame === null) frame = requestAnimationFrame(update);
    };

    const hashId = window.location.hash.slice(1);
    if (ids.includes(hashId)) setActiveId(hashId);
    else update();

    sc.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      sc.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
      clearTimeout(unlockTimerRef.current);
    };
  }, [key]);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) {
      console.warn(`ContentNav: element s id="${id}" na stránke neexistuje.`);
      return;
    }

    const sc = scrollContainerRef.current ?? window;
    const vp = getViewport(sc);
    const top = target.getBoundingClientRect().top - vp.top + vp.scrollTop - 24;

    lockRef.current = true;
    setActiveId(id);
    releaseLockLater(1000);

    sc.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.replaceState(null, '', `#${id}`);
  };

  return [activeId, scrollToSection];
};

/* ------------------------------------------------------------------ */
/* Položky                                                             */
/* ------------------------------------------------------------------ */

const itemClasses = (isActive, variant = 'desktop') =>
 variant === 'mobile'
  ? cx(
      'transition-colors duration-150',
      'hover:ring-[4px] hover:ring-inset hover:ring-[#757575]',
      'focus-within:outline focus-within:outline-[3px] focus-within:outline-custom-orange focus-within:-outline-offset-[3px]',
      isActive
        ? 'bg-[#EFF5FE] border-l-[3px] border-solid border-[#0B4199]'
        : 'bg-transparent'
    )
    : cx(
        'mb-[7px] rounded-lg transition-colors duration-150',
        'hover:ring-[4px] hover:ring-[#757575]',
        'focus-within:outline focus-within:outline-[3px] focus-within:outline-custom-orange focus-within:outline-offset-2',
        isActive
          ? 'bg-[#eff5fe] border-l-[3px] border-solid border-regal-blue rounded-l-none'
          : 'bg-transparent'
      );

const linkClasses = (isActive, variant = 'desktop') =>
  variant === 'mobile'
    ? cx(
        'block py-2.5 pr-5 text-sm leading-5 tracking-tight select-none outline-none',
        isActive ? 'pl-4 text-[#0B4199] underline' : 'pl-5 text-black'
      )
    : cx(
        'block py-2 pl-[16px] pr-3 tracking-wide select-none outline-none',
        isActive ? 'text-regal-blue' : 'text-black'
      );

const ContentNavLink = ({
  href,
  isActive,
  isAnchor,
  onAnchorClick,
  onNavigate,
  variant = 'desktop',
  children,
}) => {
  if (isAnchor) {
    return (
      <li className={itemClasses(isActive, variant)}>
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onAnchorClick(href.slice(1));
          }}
          aria-current={isActive ? 'location' : undefined}
          className={linkClasses(isActive, variant)}
        >
          {children}
        </a>
      </li>
    );
  }

  return (
    <li className={itemClasses(isActive, variant)}>
      <Link
        href={href}
        onClick={(e) => {
          e.currentTarget.blur();
          onNavigate?.();
        }}
        aria-current={isActive ? 'page' : undefined}
        className={linkClasses(isActive, variant)}
      >
        {children}
      </Link>
    </li>
  );
};

const NavList = ({ data, isItemActive, onAnchorClick, onNavigate, variant = 'desktop' }) => (
  <ul
    className={
      variant === 'mobile'
        ? 'm-0 flex list-none flex-col gap-[5px] p-0'
        : 'ml-0 pt-2 pr-3 pl-1 text-black list-none'
    }
  >
    {data.map((item) => (
      <ContentNavLink
        key={item.link}
        href={item.link}
        isAnchor={item.link.startsWith('#')}
        isActive={isItemActive(item)}
        onAnchorClick={onAnchorClick}
        onNavigate={onNavigate}
        variant={variant}
      >
        {item.name}
      </ContentNavLink>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ */
/* Mobil / tablet – rozbaľovací obsah                                  */
/* ------------------------------------------------------------------ */

const MobileContentNav = ({ data, ariaLabel, label, currentName, isItemActive, onAnchorClick }) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef(null);
  const navRef = useRef(null);
  const pinnedRef = useRef(false);
  const pathname = usePathname();

  pinnedRef.current = open;
  const hideNav = useScrollReveal(navRef, pinnedRef);

  // Pri prechode na inú stránku zbaľ
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  const handleAnchorClick = (id) => {
    // Najprv zbaľ (synchrónne), aby sa výpočet pozície nerobil
    // s rozbaleným zoznamom, ktorý by vzápätí zmizol a posunul obsah
    flushSync(() => setOpen(false));
    hideNav();
    onAnchorClick(id);
  };

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="idsk-sidebar-nav sticky top-[10px] z-30 mb-4 w-full rounded-[10px] border-2 border-[#BDBDBD] bg-white shadow-[0px_4px_8px_0px_rgba(26,26,26,0.20)] min-[1120px]:hidden"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={cx(
          'flex w-full items-start justify-between gap-4 px-5 py-2.5 text-left',
          'rounded-[8px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-custom-orange focus-visible:-outline-offset-[3px]',
          open && 'rounded-b-none border-b-2 border-[#BDBDBD]'
        )}
      >
        <span className="flex flex-col">
          <span className="text-base font-bold leading-6 tracking-wide text-[#0B4199] underline">
            {label}
          </span>
          {currentName && (
            <span className="block text-sm leading-5 tracking-tight text-black">
              {currentName}
            </span>
          )}
        </span>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className={cx(
            'h-6 w-6 shrink-0 text-[#0B4199] transition-transform duration-200 motion-reduce:transition-none',
            open && 'rotate-180'
          )}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="max-h-[70vh] overflow-y-auto overscroll-contain rounded-b-[8px] py-1"
      >
        <NavList
          data={data}
          isItemActive={isItemActive}
          onAnchorClick={handleAnchorClick}
          onNavigate={() => setOpen(false)}
          variant="mobile"
        />
      </div>
    </nav>
  );
};

/* ------------------------------------------------------------------ */
/* Hlavný komponent                                                    */
/* ------------------------------------------------------------------ */

const ContentNav = ({ data = [], ariaLabel = 'Bočné menu', mobileLabel = 'Obsah stránky' }) => {
  const pathname = usePathname();
  const rootRef = useRef(null);
  const navBoxRef = useRef(null);

  const anchorIds = data
    .filter((item) => item.link?.startsWith('#'))
    .map((item) => item.link.slice(1));

  const [activeId, scrollToSection] = useActiveSection(anchorIds, rootRef);

  const isItemActive = (item) =>
    item.link.startsWith('#') ? item.link.slice(1) === activeId : item.link === pathname;

  const currentName = data.find(isItemActive)?.name;

  // Aktívnu položku drž viditeľnú v rámci desktopovej navigácie
  useEffect(() => {
    const box = navBoxRef.current;
    const activeEl = box?.querySelector('[aria-current]');
    if (!box || !activeEl || box.offsetParent === null) return;

    const boxRect = box.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    if (elRect.top < boxRect.top) box.scrollTop -= boxRect.top - elRect.top + 16;
    else if (elRect.bottom > boxRect.bottom) box.scrollTop += elRect.bottom - boxRect.bottom + 16;
  }, [activeId]);

  return (
    <div ref={rootRef} className="contents">
      {/* Mobil / tablet */}
      <MobileContentNav
        data={data}
        ariaLabel={ariaLabel}
        label={mobileLabel}
        currentName={currentName}
        isItemActive={isItemActive}
        onAnchorClick={scrollToSection}
      />

      {/* Desktop */}
      <aside className="hidden w-72 shrink-0 flex-col bg-white py-8 min-[1120px]:flex">
        <div
          ref={navBoxRef}
          className="sticky top-4 -ml-2 pl-2 max-h-[calc(100vh-2rem)] overflow-y-auto rounded-card bg-white py-4 pr-3"
        >
          <nav aria-label={ariaLabel} className="idsk-sidebar-nav mt-3 text-base leading-6 tracking-wide text-black">
            <NavList data={data} isItemActive={isItemActive} onAnchorClick={scrollToSection} />
          </nav>
        </div>
      </aside>
    </div>
  );
};

export default ContentNav;