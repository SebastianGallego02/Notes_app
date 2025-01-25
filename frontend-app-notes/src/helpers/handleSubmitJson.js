/**
 * 
 * @param {*} formData 
 * @param {*} endpoint 
 * @returns 
 */
export const handleSubmitJson = async (formData, endpoint, token = null) => {
    try {
      if(token == null){
    
    const response = await fetch(`http://localhost:3000/api/v1/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: formData
      });
      if (!response.ok) {
        console.log(response)
        throw new Error('Error al enviar formulario');
      }
      const data = await response.json();
      console.log('Formulario enviado correctamente', data);
      return data;
    }else{
      const response = await fetch(`http://localhost:3000/api/v1/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
  
      if (!response.ok) {
        console.log(response)
        throw new Error('Error al enviar formulario');
      }
      const data = await response.json();
      console.log('Formulario enviado correctamente', data);
      return true
    } 
    } catch (error) {
      console.error('Error al hacer el post:', error);
    }
  }