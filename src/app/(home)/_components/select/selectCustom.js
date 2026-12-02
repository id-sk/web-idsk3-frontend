'use client';

// select/selectCustom.js
/**
 * Rozbaľovacie pole portálu s rovnakými triedami ako Select z @id-sk/react.
 * Štýly sú v idsk-components.css.
 *
 * Mapovanie na knižnicu:
 *   inputSize: large → idsk-select--lg, small/medium → idsk-select--sm
 *   error / errorMsg → idsk-select--error (inak idsk-select--default)
 *   prázdna hodnota  → idsk-select--empty
 *   hint             → idsk-select__label-description
 *   caption          → idsk-select__description
 *   errorMsg         → idsk-select__error-description
 *   stavy ako Radix  → data-state="open|closed", data-disabled
 *
 * Rozšírenia portálu: fullWidth (idsk-select-container--full-width), prefix „Chyba:“.
 */
import React, {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import SelectOptionsList from './selectOptionsList';
import {
  cx,
  ChevronDownIcon,
  WarningIcon,
  getEnabledIndexes,
} from './selectUtils';

const SelectDropdownCustom = forwardRef(
  (
    {
      id,
      name,
      label,
      hint,
      caption,
      error = false,
      errorMsg,
      disabled = false,
      mandatory = false,
      inputSize = 'large',
      fullWidth = false,
      placeholder = 'Vyberte položku',
      options = [],
      value,
      defaultValue = '',
      onValueChange,
      className = '',
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id || `select-${generatedId}`;
    const listboxId = `${selectId}-listbox`;
    const hintId = `${selectId}-hint`;
    const captionId = `${selectId}-caption`;
    const errorId = `${selectId}-error`;

    const wrapperRef = useRef(null);
    const typeaheadTimeoutRef = useRef(null);

    const hasError = error || !!errorMsg;
    const showError = hasError && !disabled;
    const isControlled = value !== undefined;

    const [internalValue, setInternalValue] = useState(defaultValue);
    const [isOpen, setIsOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [typeahead, setTypeahead] = useState('');

    const selectedValue = isControlled ? value : internalValue;
    const selectedOption = options.find((option) => option.value === selectedValue);
    const isEmpty = !selectedOption;

    const selectedIndex = options.findIndex((option) => option.value === selectedValue);
    const enabledOptions = options.filter((option) => !option.disabled);

    const describedBy =
      [
        hint ? hintId : null,
        caption && !hasError ? captionId : null,
        showError && errorMsg ? errorId : null,
      ]
        .filter(Boolean)
        .join(' ') || undefined;

    const setValue = (newValue) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      if (onValueChange) {
        onValueChange(newValue);
      }
    };

    const openDropdown = () => {
      if (disabled) return;
      const firstEnabledIndex = options.findIndex((option) => !option.disabled);
      const nextIndex = selectedIndex >= 0 ? selectedIndex : firstEnabledIndex;
      setIsOpen(true);
      setHighlightedIndex(nextIndex);
    };

    const closeDropdown = () => {
      setIsOpen(false);
      setHighlightedIndex(-1);
      setTypeahead('');
    };

    const selectOption = (option) => {
      if (!option || option.disabled) return;
      setValue(option.value);
      closeDropdown();
    };

    const moveHighlight = (direction) => {
      const enabledIndexes = getEnabledIndexes(options);
      if (enabledIndexes.length === 0) return;
      const currentEnabledPosition = enabledIndexes.indexOf(highlightedIndex);

      if (currentEnabledPosition === -1) {
        setHighlightedIndex(enabledIndexes[0]);
        return;
      }

      const nextPosition = direction === 'down'
        ? Math.min(currentEnabledPosition + 1, enabledIndexes.length - 1)
        : Math.max(currentEnabledPosition - 1, 0);

      setHighlightedIndex(enabledIndexes[nextPosition]);
    };

    const moveHighlightByPage = (direction) => {
      const enabledIndexes = getEnabledIndexes(options);
      if (enabledIndexes.length === 0) return;

      const currentEnabledPosition = enabledIndexes.indexOf(highlightedIndex);
      const startPosition = currentEnabledPosition === -1 ? 0 : currentEnabledPosition;
      const pageSize = 5;

      const nextPosition = direction === 'down'
        ? Math.min(startPosition + pageSize, enabledIndexes.length - 1)
        : Math.max(startPosition - pageSize, 0);

      setHighlightedIndex(enabledIndexes[nextPosition]);
    };

    const findByTypeahead = (searchTerm) => {
      const normalizedSearchTerm = searchTerm.toLowerCase();
      if (!normalizedSearchTerm) return;

      const startIndex = highlightedIndex >= 0 ? highlightedIndex + 1 : 0;
      const orderedOptions = [
        ...options.slice(startIndex),
        ...options.slice(0, startIndex),
      ];

      const foundOption = orderedOptions.find(
        (option) =>
          !option.disabled &&
          option.label.toLowerCase().startsWith(normalizedSearchTerm)
      );

      if (!foundOption) return;

      const foundIndex = options.findIndex((option) => option.value === foundOption.value);
      setHighlightedIndex(foundIndex);

      if (!isOpen) {
        setValue(foundOption.value);
      }
    };

    const handleTypeahead = (event) => {
      if (event.key.length !== 1 || event.altKey || event.ctrlKey || event.metaKey) {
        return false;
      }

      const nextTypeahead = `${typeahead}${event.key}`;
      setTypeahead(nextTypeahead);
      findByTypeahead(nextTypeahead);

      window.clearTimeout(typeaheadTimeoutRef.current);
      typeaheadTimeoutRef.current = window.setTimeout(() => {
        setTypeahead('');
      }, 700);

      return true;
    };

    const handleKeyDown = (event) => {
      if (disabled) return;

      switch (event.key) {
        case 'Enter':
        case ' ':
          event.preventDefault();
          if (!isOpen) {
            openDropdown();
            return;
          }
          selectOption(options[highlightedIndex]);
          break;
        case 'ArrowDown':
          event.preventDefault();
          if (!isOpen) { openDropdown(); return; }
          moveHighlight('down');
          break;
        case 'ArrowUp':
          event.preventDefault();
          if (!isOpen) { openDropdown(); return; }
          moveHighlight('up');
          break;
        case 'PageDown':
          event.preventDefault();
          if (!isOpen) { openDropdown(); return; }
          moveHighlightByPage('down');
          break;
        case 'PageUp':
          event.preventDefault();
          if (!isOpen) { openDropdown(); return; }
          moveHighlightByPage('up');
          break;
        case 'Home':
          event.preventDefault();
          if (isOpen && enabledOptions.length > 0) {
            setHighlightedIndex(options.findIndex((option) => !option.disabled));
          }
          break;
        case 'End':
          event.preventDefault();
          if (isOpen && enabledOptions.length > 0) {
            const lastEnabledIndex = [...options]
              .map((option, index) => ({ option, index }))
              .reverse()
              .find(({ option }) => !option.disabled)?.index;
            setHighlightedIndex(lastEnabledIndex);
          }
          break;
        case 'Escape':
          event.preventDefault();
          closeDropdown();
          break;
        case 'Tab':
          closeDropdown();
          break;
        default:
          handleTypeahead(event);
          break;
      }
    };

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
          closeDropdown();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
      if (!isOpen || highlightedIndex < 0) return;
      const activeOption = document.getElementById(`${selectId}-option-${highlightedIndex}`);
      activeOption?.scrollIntoView({ block: 'nearest' });
    }, [highlightedIndex, isOpen, selectId]);

    useEffect(() => {
      return () => {
        window.clearTimeout(typeaheadTimeoutRef.current);
      };
    }, []);

    return (
      <div
        ref={wrapperRef}
        className={cx(
          'idsk-select-container',
          fullWidth && 'idsk-select-container--full-width',
          className
        )}
      >
        {label && (
          <label htmlFor={selectId} className="idsk-select__label">
            <span className="idsk-select__label-text">
              {label}
              {mandatory ? (
                <span className="idsk-select__label-required" aria-hidden="true">
                  *
                </span>
              ) : (
                <span className="idsk-select__label-not-required">
                  (nepovinné pole)
                </span>
              )}
            </span>
          </label>
        )}

        {hint && (
          <div id={hintId} className="idsk-select__label-description">
            {hint}
          </div>
        )}

        <div className="idsk-select__wrapper">
          <button
            id={selectId}
            ref={ref}
            type="button"
            disabled={disabled}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-activedescendant={
              isOpen && highlightedIndex >= 0 ? `${selectId}-option-${highlightedIndex}` : undefined
            }
            aria-required={mandatory ? 'true' : undefined}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={describedBy}
            data-state={isOpen ? 'open' : 'closed'}
            data-disabled={disabled ? '' : undefined}
            onClick={() => { isOpen ? closeDropdown() : openDropdown(); }}
            onKeyDown={handleKeyDown}
            className={cx(
              'idsk-select',
              showError ? 'idsk-select--error' : 'idsk-select--default',
              inputSize === 'large' ? 'idsk-select--lg' : 'idsk-select--sm',
              isEmpty && 'idsk-select--empty'
            )}
          >
            <span className="idsk-select__value">
              {selectedOption ? selectedOption.label : placeholder}
            </span>

            {showError && (
              <span className="idsk-select__error-icon" aria-hidden="true">
                <WarningIcon />
              </span>
            )}

            <span className="idsk-select__chevron" aria-hidden="true">
              <ChevronDownIcon />
            </span>
          </button>

          {isOpen && (
            <SelectOptionsList
              listboxId={listboxId}
              selectId={selectId}
              options={options}
              selectedValue={selectedValue}
              highlightedIndex={highlightedIndex}
              onOptionMouseEnter={setHighlightedIndex}
              onOptionSelect={selectOption}
            />
          )}
        </div>

        <input type="hidden" name={name} value={selectedValue || ''} />

        {caption && !hasError && (
          <div id={captionId} className="idsk-select__description">
            {caption}
          </div>
        )}

        {showError && errorMsg && (
          <div id={errorId} className="idsk-select__error-description">
            <span>Chyba: </span>
            {errorMsg}
          </div>
        )}
      </div>
    );
  }
);

SelectDropdownCustom.displayName = 'SelectDropdownCustom';

export default SelectDropdownCustom;
