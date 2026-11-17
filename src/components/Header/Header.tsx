import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";
import { HeaderProps } from "../../types";

export default function Header({
  searchValue,
  onSearchChange,
  showSearch,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <img src={logo} alt="DC Chronicles" className={styles.logoImage} />
      </Link>

      {showSearch && (
        <div className={styles.searchWrapper}>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search your character..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <div className={styles.serchIcon}>⌕</div>
        </div>
      )}
    </header>
  );
}
