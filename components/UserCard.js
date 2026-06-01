import React from "react";
import styles from "../styles/UserCard.module.css";

function UserCard({ user }) {
  return (
    <div className={styles.card}>
      <h2>{user.name}</h2>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Company:</strong> {user.company.name}
      </p>
    </div>
  );
}

export default React.memo(UserCard);