"use client";
import styles from "./Dropdown.module.css";
import { useEffect, useRef, useState } from "react";

// Liste déroulante générique : affiche des items et prévient le parent du choix via onSelect
export default function Dropdown({ label = "Ingrédients", items, onSelect }) {
  // État local : seul le dropdown a besoin de savoir s'il est ouvert
  const [isOpen, setIsOpen] = useState(false);

  const [query, setQuery] = useState("");
  // Référence vers le <div> du dropdown, pour savoir si un clic a lieu dedans ou dehors
  const dropdownRef = useRef(null);

  // Fermeture : on vide aussi la recherche, pour retrouver la liste complète à la réouverture
  function closeDropdown() {
    setIsOpen(false);
    setQuery("");
  }

  useEffect(() => {
    // Fermé : inutile d'écouter les clics
    if (!isOpen) return;

    function handleClickOutside(event) {
      if (!dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") closeDropdown();
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    // Nettoyage : on retire les écouteurs quand le dropdown se ferme
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const filteredItems = items.filter((item) => item.includes(query.toLowerCase()));

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      <button className={`${styles.button} ${isOpen ? styles.open : ""}`} type="button" aria-expanded={isOpen} onClick={() => (isOpen ? closeDropdown() : setIsOpen(true))}>
        {label}
        <svg className={styles.arrow} width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0.5 0.5L7 6.5L13.5 0.5" strokeLinecap="round" stroke="currentColor" />
        </svg>
      </button>
      {isOpen && (
        <div className={styles.panel}>
          <input className={styles.search} type="text" value={query} onChange={(e) => setQuery(e.target.value)} aria-label={`Rechercher dans ${label}`} />
          <ul className={styles.list}>
            {filteredItems.map((item) => (
              <li key={item}>
                <button type="button" className={styles.item} onClick={() => onSelect(item)}>
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
