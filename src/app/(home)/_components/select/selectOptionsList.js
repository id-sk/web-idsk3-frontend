// select/selectOptionsList.js
import React from 'react';

/**
 * Zoznam možností s rovnakými triedami a data-atribútmi ako Radix Select v @id-sk/react:
 *   idsk-select__dropdown > idsk-select__dropdown-viewport > idsk-select__item
 *   data-highlighted, data-state="checked", data-disabled
 *
 * Možnosti sú <div role="option">, nie <button>: fokus ostáva na comboboxe
 * (aria-activedescendant) a možnosti nevstupujú do poradia tabulátora.
 */
const SelectOptionsList = ({
  listboxId,
  selectId,
  options,
  selectedValue,
  highlightedIndex,
  onOptionMouseEnter,
  onOptionSelect,
}) => {
  return (
    <div
      id={listboxId}
      role="listbox"
      aria-labelledby={selectId}
      className="idsk-select__dropdown"
    >
      <div className="idsk-select__dropdown-viewport">
        {options.map((option, index) => {
          const isSelected = option.value === selectedValue;
          const isHighlighted = index === highlightedIndex && !option.disabled;

          return (
            <div
              key={option.value}
              id={`${selectId}-option-${index}`}
              role="option"
              aria-selected={isSelected}
              aria-disabled={option.disabled ? 'true' : undefined}
              data-highlighted={isHighlighted ? '' : undefined}
              data-state={isSelected ? 'checked' : 'unchecked'}
              data-disabled={option.disabled ? '' : undefined}
              onMouseEnter={() => {
                if (!option.disabled) {
                  onOptionMouseEnter(index);
                }
              }}
              onMouseDown={(event) => {
                event.preventDefault();
              }}
              onClick={() => onOptionSelect(option)}
              className="idsk-select__item"
            >
              <span>{option.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectOptionsList;
