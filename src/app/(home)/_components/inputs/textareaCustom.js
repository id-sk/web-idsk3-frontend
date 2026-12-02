'use client';

import React, { forwardRef, useId, useState } from 'react';

/**
 * Viacriadkové textové pole portálu s rovnakými triedami ako Textarea z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Mapovanie na knižnicu:
 *   subtitle            → idsk-textarea__subheading
 *   description/caption → idsk-textarea__description
 *   errorMsg            → idsk-textarea__error-description
 *   error / errorMsg    → idsk-textarea--error (inak idsk-textarea--default)
 *
 * Rozšírenia portálu: fullWidth (idsk-textarea-container--full-width),
 * announceError (role="alert" na chybe), prefix „Chyba:“.
 */

const cx = (...classes) => classes.filter(Boolean).join(' ');
const normalizeReactId = (value) => value.replace(/:/g, '');
const mergeIds = (...ids) => ids.filter(Boolean).join(' ') || undefined;

const WarningIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    fill="currentColor"
    width="20"
    height="20"
  >
    <path d="M12 2 1 21h22L12 2Zm1 16h-2v-2h2v2Zm0-4h-2V9h2v5Z" />
  </svg>
);

const TextareaCustom = forwardRef(
  (
    {
      id,
      name,
      label,
      subtitle,
      description,
      caption,
      mandatory = false,
      required,
      optionalText = '(nepovinné pole)',
      disabled = false,
      error = false,
      errorMsg,
      announceError = false,
      maxLength = 1000,
      value,
      defaultValue = '',
      onChange,
      placeholder,
      rows = 4,
      fullWidth = false,
      className = '',
      textareaClassName = '',
      'aria-describedby': externalDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = normalizeReactId(useId());
    const textareaId = id || `textarea-${generatedId}`;
    const subheadingId = subtitle ? `${textareaId}-subheading` : undefined;
    const hintText = description || caption;
    const hintId = hintText ? `${textareaId}-hint` : undefined;
    const errorId = errorMsg ? `${textareaId}-error` : undefined;
    const counterSrId =
      maxLength !== undefined ? `${textareaId}-counter-sr` : undefined;

    const hasError = error || Boolean(errorMsg);
    const isRequired = required ?? mandatory;

    const [internalCount, setInternalCount] = useState(
      () => String(defaultValue ?? '').length
    );

    const charCount =
      value !== undefined ? String(value ?? '').length : internalCount;

    const describedBy = mergeIds(
      externalDescribedBy,
      subheadingId,
      hintId,
      counterSrId,
      hasError ? errorId : undefined
    );

    const handleChange = (event) => {
      if (value === undefined) {
        setInternalCount(event.target.value.length);
      }
      onChange?.(event);
    };

    return (
      <div
        className={cx(
          'idsk-textarea-container',
          fullWidth && 'idsk-textarea-container--full-width',
          className
        )}
      >
        {label && (
          <label htmlFor={textareaId} className="idsk-textarea__label">
            <span className="idsk-textarea__label-text">
              {label}
              {isRequired ? (
                <span className="idsk-textarea__label-required" aria-hidden="true">
                  *
                </span>
              ) : (
                <span className="idsk-textarea__label-not-required" aria-hidden="true">
                  {optionalText}
                </span>
              )}
            </span>
          </label>
        )}

        {subtitle && (
          <span id={subheadingId} className="idsk-textarea__subheading">
            {subtitle}
          </span>
        )}

        <div className="idsk-textarea__wrapper">
          <textarea
            {...props}
            id={textareaId}
            ref={ref}
            name={name}
            rows={rows}
            aria-required={isRequired ? 'true' : undefined}
            disabled={disabled}
            maxLength={maxLength}
            value={value}
            defaultValue={value === undefined ? defaultValue : undefined}
            onChange={handleChange}
            placeholder={placeholder}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={describedBy}
            className={cx(
              'idsk-textarea',
              hasError ? 'idsk-textarea--error' : 'idsk-textarea--default',
              textareaClassName
            )}
          />

          {hasError && (
            <span className="idsk-textarea__wrapper__error-icon" aria-hidden="true">
              <WarningIcon />
            </span>
          )}

          {maxLength !== undefined && (
            <>
              <span className="idsk-character-count" aria-hidden="true">
                {charCount}/{maxLength}
              </span>
              <span id={counterSrId} className="idsk-character-count-sr sr-only">
                {`Napísaných ${charCount} znakov z maximálne ${maxLength}.`}
              </span>
            </>
          )}
        </div>

        {(hintText || (hasError && errorMsg)) && (
          <div className="idsk-textarea__footer">
            <div className="idsk-textarea__footer-left">
              {hintText && (
                <span id={hintId} className="idsk-textarea__description">
                  {hintText}
                </span>
              )}

              {hasError && errorMsg && (
                <span
                  id={errorId}
                  className="idsk-textarea__error-description"
                  role={announceError ? 'alert' : undefined}
                >
                  <span>Chyba: </span>
                  {errorMsg}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

TextareaCustom.displayName = 'TextareaCustom';

export default TextareaCustom;