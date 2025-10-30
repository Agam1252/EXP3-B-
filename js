import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

const LibraryApp = () => {
  const [books, setBooks] = useState([
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { title: '1984', author: 'George Orwell' },
    { title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [newBook, setNewBook] = useState({ title: '', author: '' });

  // Filter books based on search query
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle input changes for new book
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  // Add new book
  const addBook = (e) => {
    e.preventDefault();
    if (newBook.title.trim() === '' || newBook.author.trim() === '') return;
    setBooks([...books, newBook]);
    setNewBook({ title: '', author: '' });
  };

  // Remove book by index
  const removeBook = (index) => {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>Library Management</h2>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by title or author..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '8px',
          marginBottom: '20px',
          fontSize: '16px',
          boxSizing: 'border-box',
        }}
      />

      {/* Add Book Form */}
      <form onSubmit={addBook} style={{ display: 'flex', marginBottom: '20px', gap: '10px' }}>
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={newBook.title}
          onChange={handleInputChange}
          style={{ flex: 1, padding: '8px' }}
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={newBook.author}
          onChange={handleInputChange}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>

      {/* Book List */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book, index) => (
            <li
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px',
                borderBottom: '1px solid #ccc',
                alignItems: 'center',
              }}
            >
              <span>
                <strong>{book.title}</strong> by {book.author}
              </span>
              <button
                onClick={() => removeBook(index)}
                style={{
                  backgroundColor: '#ff4d4d',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Remove
              </button>
            </li>
          ))
        ) : (
          <li style={{ textAlign: 'center', padding: '10px', color: '#777' }}>No books found</li>
        )}
      </ul>
    </div>
  );
};

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<LibraryApp />);
