'use client';

import React, { useState } from 'react';

/**
 * Omrvinková navigácia portálu s rovnakými triedami ako Breadcrumbs z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Rovnako ako v knižnici je posledná položka vždy aktuálna stránka
 * a oddeľovač je za položkou (nie pred ňou).
 * Rozšírenie portálu: homeVariant="icon" (ikona domčeka namiesto textu).
 */

const cx = (...classes) => classes.filter(Boolean).join(' ');

const HomeIcon = () => (
  <svg
    className="idsk-breadcrumbs__home-icon"
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
  >
    <path
      d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10.5Z"
      fill="currentColor"
    />
  </svg>
);

const BreadcrumbLink = ({ href, label, isHomeIcon }) => {
  const content = isHomeIcon ? (
    <>
      <HomeIcon />
      <span className="sr-only">{label}</span>
    </>
  ) : (
    label
  );

  if (href) {
    return (
      <a href={href} className="idsk-breadcrumbs__link idsk-focus-outline">
        {content}
      </a>
    );
  }

  return <span className="idsk-breadcrumbs__link">{content}</span>;
};

const BreadcrumbSeparator = () => (
  <span aria-hidden="true" className="idsk-breadcrumbs__separator">
    <svg
      width="5"
      height="10"
      viewBox="0 0 5 10"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1 1.5L4 5L1 8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

const BreadcrumbCustom = ({
  items = [],
  homeHref = '/',
  homeLabel = 'Domov',
  homeVariant = 'text', // 'text' | 'icon'
  ariaLabel = 'Omrvinková navigácia',
  collapseOnMobile = false,
  className = '',
  ...props
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const allItems = [
    { href: homeHref, label: homeLabel, isHome: true },
    ...items,
  ];

  const lastItem = allItems[allItems.length - 1];
  const linkItems = allItems.slice(0, -1);
  const hasCollapse = collapseOnMobile && linkItems.length > 2;

  const isHomeIcon = (item) => item.isHome && homeVariant === 'icon';

  return (
    <nav
      aria-label={ariaLabel}
      data-idsk="breadcrumbs"
      data-collapse={hasCollapse ? '' : undefined}
      data-expanded={hasCollapse && isExpanded ? '' : undefined}
      className={cx('idsk-breadcrumbs', className)}
      {...props}
    >
      <ol className="idsk-breadcrumbs__list">
        {linkItems.length > 0 && (
          <li className="idsk-breadcrumbs__item">
            <BreadcrumbLink
              href={linkItems[0].href}
              label={linkItems[0].label}
              isHomeIcon={isHomeIcon(linkItems[0])}
            />
            <BreadcrumbSeparator />
          </li>
        )}

        {hasCollapse && (
          <li className="idsk-breadcrumbs__item idsk-breadcrumbs__item--expand">
            <button
              type="button"
              className="idsk-breadcrumbs__expand-btn idsk-focus-outline"
              aria-expanded={isExpanded}
              aria-label="Zobraziť celú navigačnú cestu"
              onClick={() => setIsExpanded(true)}
            >
              &hellip;
            </button>
            <BreadcrumbSeparator />
          </li>
        )}

        {linkItems.slice(1, hasCollapse ? -1 : undefined).map((item, index) => (
          <li
            key={`${index}-${item.href ?? item.label}`}
            className={cx(
              'idsk-breadcrumbs__item',
              hasCollapse && 'idsk-breadcrumbs__item--middle',
            )}
          >
            <BreadcrumbLink href={item.href} label={item.label} />
            <BreadcrumbSeparator />
          </li>
        ))}

        {hasCollapse && linkItems.length > 1 && (
          <li className="idsk-breadcrumbs__item">
            <BreadcrumbLink
              href={linkItems[linkItems.length - 1].href}
              label={linkItems[linkItems.length - 1].label}
            />
            <BreadcrumbSeparator />
          </li>
        )}

        <li
          className="idsk-breadcrumbs__item idsk-breadcrumbs__item--current"
          aria-current="page"
        >
          {isHomeIcon(lastItem) ? (
            <>
              <HomeIcon />
              <span className="sr-only">{lastItem.label}</span>
            </>
          ) : (
            lastItem.label
          )}
        </li>
      </ol>
    </nav>
  );
};

export default BreadcrumbCustom;