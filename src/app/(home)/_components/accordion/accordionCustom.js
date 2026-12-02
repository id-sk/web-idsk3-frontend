'use client';

import React, { useState, useId } from 'react';

/**
 * Akordeón portálu s rovnakými triedami ako Accordion z @id-sk/react.
 * Štýly sú v idsk-components.css.
 * Štruktúra: nadpis obaľuje tlačidlo (vzor WAI-ARIA APG).
 * Demo stavy: className="demo-hover-state" / "demo-focus-state".
 */
export const CustomAccordion = ({
  id,
  heading,
  headingLevel = 3,
  subTitle,
  children,
  initiallyClosed = true,
  disabled = false,
  className = '',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(!initiallyClosed);

  const generatedId = useId();
  const contentId = id || `accordion-item-${generatedId}`;
  const buttonId = `${contentId}-button`;

  const HeadingTag = `h${headingLevel}`;

  return (
    <div className={`idsk-accordion ${className}`.trim()} {...props}>
      <div className="idsk-accordion__item">
        <HeadingTag className="idsk-accordion__heading">
          <button
            id={buttonId}
            className="idsk-accordion__button"
            type="button"
            aria-expanded={isOpen}
            aria-controls={contentId}
            disabled={disabled}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="idsk-accordion__title-row">
              <span className="idsk-accordion__title">{heading}</span>
              <span className="idsk-accordion__chevron" aria-hidden="true" />
            </span>
            {subTitle && (
              <span className="idsk-accordion__meta">
                <span className="idsk-accordion__description">{subTitle}</span>
              </span>
            )}
          </button>
        </HeadingTag>

        <div id={contentId} className="idsk-accordion__content" hidden={!isOpen}>
          <div className="idsk-accordion__inner">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default CustomAccordion;
