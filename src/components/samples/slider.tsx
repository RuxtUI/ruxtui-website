'use client';

import { useState, type CSSProperties } from 'react';

import styles from './samples.module.css';

const MIN = 10;
const MAX = 24;

export function SizeSlider() {
  const [size, setSize] = useState(14);
  const filled = `${((size - MIN) / (MAX - MIN)) * 100}%`;
  return (
    <label className="flex flex-col gap-2 font-medium">
      Size: {size}
      <input
        type="range"
        min={MIN}
        max={MAX}
        value={size}
        tabIndex={-1}
        onChange={(event) => setSize(Number(event.target.value))}
        className={styles.slider}
        style={{ '--filled': filled } as CSSProperties}
      />
    </label>
  );
}
