'use client';

import React, { forwardRef, useEffect, useId, useRef } from 'react';

/**
 * Zaškrtávacie pole portálu s rovnakými triedami ako Checkbox z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Mapovanie na knižnicu:
 *   inputSize: large → (bez modifikátora), small → idsk-checkbox--sm
 *   errorMsg  → idsk-checkbox__error-message
 *
 * Rozšírenia portálu: optionalText (idsk-checkbox__optional), prefix „Chyba:“ v chybovej hláške.
 */

const normalizeReactId = (value) => value.replace(/:/g, '');
const mergeIds = (...ids) => ids.filter(Boolean).join(' ') || undefined;
const cx = (...classes) => classes.filter(Boolean).join(' ');

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const RemoveIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const Checkbox = forwardRef(
  (
    {
      id,
      name,
      disabled = false,
      error = false,
      errorMsg,
      label,
      hint,
      mandatory = true,
      required,
      optionalText = '(nepovinné pole)',
      fullWidth = false, // ponechané kvôli kompatibilite, kontajner je vždy na celú šírku
      inputSize = 'large',
      indeterminate = false,
      className = '',
      'aria-describedby': externalDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = normalizeReactId(useId());
    const checkboxId = id || `checkbox-${generatedId}`;
    const hintId = hint ? `${checkboxId}-hint` : undefined;
    const errorId = errorMsg ? `${checkboxId}-error` : undefined;

    const hasError = error || Boolean(errorMsg);
    const isRequired = required ?? mandatory;
    const describedBy = mergeIds(
      externalDescribedBy,
      hintId,
      hasError ? errorId : undefined
    );

    const internalRef = useRef(null);

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = Boolean(indeterminate);
      }
    }, [indeterminate]);

    const setRefs = (node) => {
      internalRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    return (
      <div
        className={cx(
          'idsk-checkbox',
          inputSize === 'small' && 'idsk-checkbox--sm',
          className
        )}
      >
        <input
          {...props}
          ref={setRefs}
          id={checkboxId}
          type="checkbox"
          name={name}
          disabled={disabled}
          aria-required={isRequired ? 'true' : undefined}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={describedBy}
          className="idsk-checkbox__input"
        />

        <label htmlFor={checkboxId} className="idsk-checkbox__label">
          {label}
          {isRequired ? (
            <span aria-hidden="true" className="idsk-checkbox__required">
              *
            </span>
          ) : (
            <span aria-hidden="true" className="idsk-checkbox__optional">
              {optionalText}
            </span>
          )}
        </label>

        <span
          aria-hidden="true"
          className="idsk-checkbox__indicator idsk-checkbox__indicator--check"
        >
          <CheckIcon />
        </span>
        <span
          aria-hidden="true"
          className="idsk-checkbox__indicator idsk-checkbox__indicator--indeterminate"
        >
          <RemoveIcon />
        </span>

        {hint && (
          <div id={hintId} className="idsk-checkbox__hint">
            {hint}
          </div>
        )}

        {hasError && errorMsg && (
          <div id={errorId} className="idsk-checkbox__error-message">
            <span>Chyba: </span>
            {errorMsg}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;