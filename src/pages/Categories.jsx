import React, { useState } from 'react';
const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const addCategory = () => {
    if (name.trim() === '') return;
    if (categories.find(cat => cat.name.toLowerCase() === name.toLowerCase())) return;

    setCategories([...categories, { name, description }]);
    setName('');
    setDescription('');
  };

  const deleteCategory = (nameToDelete) => {
    setCategories(categories.filter(cat => cat.name !== nameToDelete));
  };

  return (
    <div className="category-container">
      <h2 className="category-title">Task Categories</h2>

      <div className="category-input-section">
        <input
          type="text"
          placeholder="Category name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="category-input"
        />
        <input
          type="text"
          placeholder="Short description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="category-input"
        />
        <button onClick={addCategory} className="category-add-btn">Add</button>
      </div>

      {categories.length === 0 ? (
        <p style={{ color: 'gray', fontStyle: 'italic' }}>No categories yet. Add some!</p>
      ) : (
        <ul className="category-list">
          {categories.map((cat, index) => (
            <li key={index} className="category-item">
              <div>
                <strong>{cat.name}</strong>
                <p style={{ fontSize: '14px', marginTop: '4px' }}>{cat.description}</p>
              </div>
              <button onClick={() => deleteCategory(cat.name)} className="delete-cat-btn">
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Categories;
