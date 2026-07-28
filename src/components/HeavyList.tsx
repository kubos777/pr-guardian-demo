/**
 * HeavyList component.
 * BUG: heavy import + unnecessary re-render on every render.
 */

import React from 'react';
// BUG (Performance): importing the entire lodash library instead of the single function.
import _ from 'lodash';

interface HeavyListProps {
  items: string[];
}

export function HeavyList({ items }: HeavyListProps): React.ReactElement {
  // BUG (Performance): this array is rebuilt and re-sorted on EVERY render,
  // and a new inline handler is allocated per item.
  const sorted = _.sortBy(items.map((i) => i.toUpperCase()));

  return (
    <ul>
      {sorted.map((item, index) => (
        <li key={index} onClick={() => console.log('clicked', item)}>
          {item}
        </li>
      ))}
    </ul>
  );
}
