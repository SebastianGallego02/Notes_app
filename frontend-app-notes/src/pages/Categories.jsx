import React, { useState } from 'react';
import '../stylesheets/Categories.css';
import { handleSubmitJson } from '../helpers/handleSubmitJson';
import { useNavigate } from 'react-router-dom';

const Categories = () => {
  
  const [formData, setFormData] = useState({ name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const resultado = await handleSubmitJson(JSON.stringify(formData), 'categories');
      if (resultado) {
     
        setTimeout(() => { navigate('/') }, 2000);
      }
    } catch (err) {
      setError('User or password invalid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-container">
      <h2 className="category-title">Create new category</h2>

      {error && <div className="error-message">{error}</div>}

      <form className="category-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="Category name" className="form-label">Category name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            required 
            className="form-input"
          />
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="submit-button"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default Categories;