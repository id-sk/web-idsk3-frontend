'use client';

import React, { Children, cloneElement, forwardRef, useId } from 'react';

/**
 * Prepínacie pole portálu s rovnakými triedami ako Radio / RadioGroup z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Mapovanie na knižnicu:
 *   RadioButtonGroup → idsk-radio-group (fieldset)
 *   RadioButton      → idsk-radio (+ idsk-radio--sm pre inputSize="small")
 *
 * Rozšírenia portálu: text „(nepovinné pole)“ (idsk-radio-group__optional),
 * prefix „Chyba:“ v chybovej hláške.
 */

const normalizeReactId = (value) => value.replace(/:/g, '');
const mergeIds = (...ids) => ids.filter(Boolean).join(' ') || undefined;
const cx = (...classes) => classes.filter(Boolean).join(' ');

export const RadioButtonGroup = ({
  id,
  legend,
  hint,
  mandatory = true,
  required,
  errorMsg,
  name,
  className = '',
  children,
  'aria-describedby': externalDescribedBy,
  ...props
}) => {
  const generatedId = normalizeReactId(useId());
  const groupId = id || `radio-group-${generatedId}`;
  const hintId = hint ? `${groupId}-hint` : undefined;
  const errorId = errorMsg ? `${groupId}-error` : undefined;
  const hasError = Boolean(errorMsg);
  const isRequired = required ?? mandatory;

  const groupDescribedBy = mergeIds(externalDescribedBy, hintId, errorId);

  const renderedChildren = Children.map(children, (child) => {
    if (!React.isValidElement(child)) {
      return child;
    }

    return cloneElement(child, {
      name: child.props.name || name,
      error: child.props.error || hasError,
    });
  });

  return (
    <fieldset
      {...props}
      id={groupId}
      className={cx('idsk-radio-group', className)}
      role="radiogroup"
      aria-required={isRequired ? 'true' : undefined}
      aria-describedby={groupDescribedBy}
      aria-invalid={hasError ? 'true' : undefined}
    >
      {legend && (
        <legend className="idsk-radio-group__legend">
          <span className="idsk-radio-group__legend-content">
            {legend}
            {isRequired ? (
              <span aria-hidden="true" className="idsk-radio__required">
                *
              </span>
            ) : (
              <span aria-hidden="true" className="idsk-radio-group__optional">
                (nepovinné pole)
              </span>
            )}
          </span>
        </legend>
      )}

      {hint && (
        <div id={hintId} className="idsk-radio-group__hint">
          {hint}
        </div>
      )}

      {hasError && (
        <div id={errorId} className="idsk-radio-group__error-message">
          <span>Chyba: </span>
          {errorMsg}
        </div>
      )}

      <div className="idsk-radio-group__items">{renderedChildren}</div>
    </fieldset>
  );
};

export const RadioButton = forwardRef(
  (
    {
      id,
      name,
      value,
      disabled = false,
      error = false,
      label,
      hint,
      inputSize = 'large',
      className = '',
      'aria-describedby': externalDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = normalizeReactId(useId());
    const radioId = id || `radio-${generatedId}`;
    const itemHintId = hint ? `${radioId}-hint` : undefined;

    const describedBy = mergeIds(externalDescribedBy, itemHintId);

    return (
      <div
        className={cx(
          'idsk-radio',
          inputSize === 'small' && 'idsk-radio--sm',
          className
        )}
      >
        <input
          {...props}
          id={radioId}
          ref={ref}
          type="radio"
          name={name}
          value={value}
          disabled={disabled}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className="idsk-radio__input"
        />

        <label htmlFor={radioId} className="idsk-radio__label">
          {label}
        </label>

        {hint && (
          <div id={itemHintId} className="idsk-radio__hint">
            {hint}
          </div>
        )}
      </div>
    );
  }
);

RadioButton.displayName = 'RadioButton';