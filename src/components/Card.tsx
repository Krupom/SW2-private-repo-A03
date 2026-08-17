import styles from "./card.module.css";
import Image from "next/image";

export default function Card() {
  return (
    <div className={styles.card}>
      <div className={styles.cardimg}>
        <Image src="/img/card.jpg" alt="card" layout="fill" objectFit="cover" />
      </div>
    
      <div className={styles.cardText}>
        <h3>Wedding Venue</h3>
        <p>Beautiful spaces designed to make your special day unforgettable.</p>
      </div>
    </div>
  );
}