"use client";
import styles from "./Dropdown.module.css";
import { useState } from "react";

export default function Dropdown({ label = "Ingrédients", items, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.dropdown}>
      <button className={`${styles.button} ${isOpen ? styles.open : ""}`} type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {label}
        <svg className={styles.arrow} width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0.5 0.5L7 6.5L13.5 0.5" strokeLinecap="round" stroke="currentColor" />
        </svg>
      </button>
      {isOpen && (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item}>
              <button type="button" className={styles.item} onClick={() => onSelect(item)}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
