import { supabase } from "../client";
import { useState } from 'react';
import { useNavigate } from 'react-router';

function AddCreator() {

    const navigate = useNavigate();

    const [formData , setFormData] = useState({
        name: '',
        imageURL: '',
        description: '',
        url: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { data, error } = await supabase
            .from('creators')
            .insert([formData])
        
            if (error) {
                console.error('Error:', error.message);
            }   else {
                console.log('Inserted:', data);
                alert('Saved successfully');
                navigate('/');
            }
    }
    
    return(
        <>
            <h1>Add Creator</h1>
            <form onSubmit={handleSubmit}>
                <div className='form-element'>
                    <label for="name">Name</label>
                    <input 
                        name="name"
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required/>
                </div>
                <div className='form-element'>
                    <label for="imageURL">Image</label>
                    <p class='subtext'>Add an image URL. Be sure to include <i>https://</i></p>
                    <input 
                        name="imageURL"
                        type="url"
                        placeholder="https://example.com/"
                        value={formData.imageURL}
                        onChange={handleChange} 
                        required />
                </div>
                <div className='form-element'>
                    <label for="description">Description</label>
                    <textarea name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required></textarea>
                </div>
                <div className='form-element'>
                    <label for="url">Social Media</label>
                    <p class='subtext'>Include a link to a social media profile (YouTube, TikTok, etc.)</p>
                    <input 
                        name="url" 
                        type="url" 
                        placeholder="https://youtube.com/[user]"
                        value={formData.url}
                        onChange={handleChange}
                        required/>
                </div>

                <button type="submit">Submit</button>
                
            </form>
        </>
    )
}

export default AddCreator;