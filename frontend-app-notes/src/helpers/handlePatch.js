/**
 * 
 * @param {*} formData 
 * @param {*} endpoint 
 * @returns 
 */
export const handlePatch = async (formData, endpoint, id) => {
    try {
        const response = await fetch(`http://localhost:3000/api/v1/${endpoint}/${id}`, {
            method: 'PATCH',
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

    } catch (error) {
        console.error('Error al hacer el patch:', error);
    }
}