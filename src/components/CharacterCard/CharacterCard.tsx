import styles from "./CharacterCard.module.css"; 
import { type CharacterCardProps } from "../../types"; 

export default function CharacterCard({ name, image, onClick }: CharacterCardProps) {
  return (
    <div className={styles.card} onClick={onClick}>
      <img
        src={image}
        alt={name}
        loading="lazy"
        className={styles.image}
      />
      <h3 className={styles.title}>{name}</h3>
    </div>
  );
}