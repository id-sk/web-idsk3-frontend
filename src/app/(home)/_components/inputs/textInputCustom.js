'use client';

import React, { forwardRef, useId } from 'react';

/**
 * Textové pole portálu s rovnakými triedami ako Input z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Mapovanie na knižnicu:
 *   inputSize: large → idsk-input--lg, small/medium → idsk-input--sm
 *   error / errorMsg    → idsk-input--error (inak idsk-input--default)
 *   subtitle            → idsk-input__subheading
 *   description/caption → idsk-input__description
 *   errorMsg            → idsk-input__error-description
 *
 * Rozšírenia portálu: fullWidth (idsk-input-container--full-width), prefix „Chyba:“.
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

const TextInputCustom = forwardRef(
  (
    {
      id,
      name,
      type = 'text',
      autoComplete,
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
      inputSize = 'large',
      fullWidth = false,
      value,
      defaultValue,
      onChange,
      placeholder,
      className = '',
      inputClassName = '',
      'aria-describedby': externalDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = normalizeReactId(useId());
    const inputId = id || `input-${generatedId}`;
    const subheadingId = subtitle ? `${inputId}-subheading` : undefined;
    const hintText = description || caption;
    const hintId = hintText ? `${inputId}-hint` : undefined;
    const errorId = errorMsg ? `${inputId}-error` : undefined;

    const hasError = error || Boolean(errorMsg);
    const isRequired = required ?? mandatory;
    const describedBy = mergeIds(
      externalDescribedBy,
      subheadingId,
      hintId,
      hasError ? errorId : undefined
    );

    return (
      <div
        className={cx(
          'idsk-input-container',
          fullWidth && 'idsk-input-container--full-width',
          className
        )}
      >
        {label && (
          <label htmlFor={inputId} className="idsk-input__label">
            <span className="idsk-input__label-text">
              {label}
              {isRequired ? (
                <span className="idsk-input__label-required" aria-hidden="true">
                  *
                </span>
              ) : (
                <span className="idsk-input__label-not-required">
                  {optionalText}
                </span>
              )}
            </span>
          </label>
        )}

        {subtitle && (
          <span id={subheadingId} className="idsk-input__subheading">
            {subtitle}
          </span>
        )}

        <div className="idsk-input__input-wrapper">
          <input
            {...props}
            id={inputId}
            ref={ref}
            name={name}
            type={type}
            autoComplete={autoComplete}
            aria-required={isRequired ? 'true' : undefined}
            disabled={disabled}
            value={value}
            defaultValue={value === undefined ? defaultValue : undefined}
            onChange={onChange}
            placeholder={placeholder}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={describedBy}
            className={cx(
              'idsk-input',
              hasError ? 'idsk-input--error' : 'idsk-input--default',
              inputSize === 'large' ? 'idsk-input--lg' : 'idsk-input--sm',
              inputClassName
            )}
          />

          {hasError && (
            <span className="idsk-input__input-wrapper__error-icon" aria-hidden="true">
              <WarningIcon />
            </span>
          )}
        </div>

        {hintText && (
          <span id={hintId} className="idsk-input__description">
            {hintText}
          </span>
        )}

        {hasError && errorMsg && (
          <span id={errorId} className="idsk-input__error-description">
            <span>Chyba: </span>
            {errorMsg}
          </span>
        )}
      </div>
    );
  }
);

TextInputCustom.displayName = 'TextInputCustom';

export default TextInputCustom;
