'use client';

import React, { forwardRef, useState } from 'react';
import Link from 'next/link';

/**
 * Tlačidlo portálu s rovnakými triedami ako Button z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Mapovanie na knižnicu:
 *   status:  basic → color-primary, success → color-success, warning → color-error
 *   size:    small → sm, medium → md, large → lg
 */

const idskVariant = {
  primary: 'idsk-button--primary',
  secondary: 'idsk-button--secondary',
  tertiary: 'idsk-button--tertiary',
};

const idskColorScheme = {
  basic: 'idsk-button--color-primary',
  success: 'idsk-button--color-success',
  warning: 'idsk-button--color-error',
};

const idskSize = {
  small: 'idsk-button--sm',
  medium: 'idsk-button--md',
  large: 'idsk-button--lg',
};

const ButtonCustom = forwardRef(({
  children,
  variant = 'primary', // primary | secondary | tertiary
  status = 'basic',    // basic | success | warning
  size = 'large',      // small | medium | large
  iconLeft,
  iconRight,
  iconOnly = false,
  fullWidth = false,
  disabled = false,
  href,
  className = '',
  onClick,
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}, ref) => {
  const [isEnterPressed, setIsEnterPressed] = useState(false);
  const isLink = Boolean(href);

  const classes = [
    'idsk-button',
    idskVariant[variant],
    idskColorScheme[status],
    idskSize[size],
    iconOnly && 'idsk-button--icon-only',
    fullWidth && 'idsk-button--full-width',
    isEnterPressed && !disabled && 'idsk-button--pressed',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    if (onClick) onClick(e);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !disabled) {
      setIsEnterPressed(true);
    }

    if (onKeyDown) onKeyDown(e);
  };

  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      setIsEnterPressed(false);
    }

    if (onKeyUp) onKeyUp(e);
  };

  const handleBlur = (e) => {
    setIsEnterPressed(false);

    if (onBlur) onBlur(e);
  };

  const content = (
    <>
      {iconLeft != null && <span aria-hidden="true">{iconLeft}</span>}
      {children != null && <span>{children}</span>}
      {iconRight != null && <span aria-hidden="true">{iconRight}</span>}
    </>
  );

  if (isLink) {
    return (
      <Link
        ref={ref}
        href={href}
        aria-disabled={disabled ? 'true' : undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onBlur={handleBlur}
        className={classes}
        {...props}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      type={props.type || 'button'}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      onBlur={handleBlur}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
});

ButtonCustom.displayName = 'ButtonCustom';

export default ButtonCustom;
