import React from 'react'
import { FaPaperPlane } from "react-icons/fa6";
import { FaCircleXmark } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from 'react-router-dom'
import '../stylesheets/Modal.css'
import logo from '../images/Gaselo notes.png'

const Modal = ({ visible, onClose }) => {
  
  const handleOnClose = (e) => {
    console.log('Clicking');
    console.log(e.target.id);
    if(e.target.id === 'closeModal') onClose();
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
          <div className='form-container'>
           
            <input 
              type='text' 
              placeholder='new description of note' 
              className='modal-input'
            />
            <div className='input-divider'></div>
            
            <button className='submit-button'>
              <p>Save</p>
              <FaPaperPlane/>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Modal;