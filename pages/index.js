import { useState } from "react";
import UserCard from "../components/UserCard";
import styles from "../styles/Home.module.css";

export default function Home({ users }) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>User Dashboard</h1>

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchBox}
      />

      {users.length === 0 ? (
        <p>Loading users...</p>
      ) : (
        <div className={styles.grid}>
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

export async function getServerSideProps() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = await response.json();

  return {
    props: {
      users,
    },
  };
}