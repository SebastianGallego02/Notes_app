import React, { useState } from 'react'
import { FaPaperPlane } from "react-icons/fa6";
import { Link } from 'react-router-dom'
import '../stylesheets/Modal.css'
import logo from '../images/Gaselo notes.png'
import { handlePatch } from '../helpers/handlePatch';

const Modal = ({ visible, onClose, editingElement }) => {
  const [formData, setFormData] = useState({ description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleOnClose = (e) => {
    if(e.target.id === 'closeModal') onClose();
  };
  
  const handleChange = (e) => {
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
      const resultado = await handlePatch(JSON.stringify(formData), 'tasks', editingElement);
      if (resultado) {
        console.log(resultado);
        onClose();
      }
    } catch (err) {
      setError('No se pudo reemplazar');
    } finally {
      setLoading(false);
    }
  };

  if(!visible) return null;

  return (
    <div id='closeModal' onClick={handleOnClose} className='modal-overlay'>
      <div className='modal-container'>
        <div className='modal-header'>
          <div className='logo-container'>
            <img 
              className='logo'
              src={logo} 
              alt="Logo" 
            />
          </div>
          <div className='modal-title'>Editing
            <button 
              className='close-btn' 
              id='closeModal' 
              onClick={handleOnClose}
            >
              X
            </button>
          </div>
        </div>
        
        <div className='modal-content'>
          <form onSubmit={handleSubmit} className='form-container'>
            {error && <div className='error-message'>{error}</div>}
           
            <input 
              type='text' 
              name='description'
              placeholder='new description of note' 
              className='modal-input'
              value={formData.description}
              onChange={handleChange}
              required
            />
            <div className='input-divider'></div>
            
            <button 
              type='submit' 
              className='submit-button'
              disabled={loading}
            >
              <p>{loading ? 'Saving...' : 'Save'}</p>
              <FaPaperPlane/>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Modal;