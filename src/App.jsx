import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // เก็บคำค้นหาและผลลัพธ์หนังสือ
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  // API: https://openlibrary.org/search.json?q=<query>
  async function getBook(searchQuery) {
    try {
      const response = await axios.get(
        `https://openlibrary.org/search.json?q=${searchQuery}`
      );
      setBooks(response.data.docs || []);
      setError("");
    } catch {
      setBooks([]);
      setError("ค้นหาหนังสือไม่สำเร็จ กรุณาลองอีกครั้ง");
    }
  }

  // ค้นหาอีกครั้งเมื่อข้อความในช่องค้นหาเปลี่ยน
  useEffect(() => {
    if (query.trim() === "") {
      setBooks([]);
      setError("");
      return;
    }

    getBook(query);
  }, [query]);

  return (
    <main className="App">
      <h1>Find a Book</h1>
      <input
        aria-label="ค้นหาหนังสือ"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for a book..."
      />
      {error && <p role="alert">{error}</p>}
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
