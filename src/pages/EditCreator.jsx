import { useParams } from "react-router";
import { supabase } from "../client";
import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";

function EditCreator() {

    const navigate = useNavigate();
    const { id } = useParams();
        const [formData, setFormData] = useState({
            name: "",
            imageURL: "",
            description: "",
            url: ""
        });

    const fetchData = async () => {
        const { data, error } = await supabase.from('creators').select().eq('id', id).single();
        if (error) {
            console.error('Error fetching data:', error);
        } else {
            setFormData(data);
        }
    }

    useEffect(() => {
        if (id) {
            fetchData();
        }
    }, [id])

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { data, error } = await supabase
            .from('creators')
            .update([formData])
            .eq('id', id);
        
        if (error) {
            console.error('Error:', error.message);
        }   else {
            console.log('Inserted:', data);
            alert('Saved successfully');
        }

        navigate('/');
    }


    return(
        <>
        <h1>Edit Creator</h1>
            <form onSubmit={handleSubmit}>
                <div className='form-element'>
                    <label htmlFor="name">Name</label>
                    <input 
                        name="name"
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required/>
                </div>
                <div className='form-element'>
                    <label htmlFor="imageURL">Image</label>
                    <p className='subtext'>Add an image URL. Be sure to include <i>https://</i></p>
                    <input 
                        name="imageURL"
                        type="url"
                        placeholder="https://example.com/"
                        value={formData.imageURL}
                        onChange={handleChange} 
                        required />
                </div>
                <div className='form-element'>
                    <label htmlFor="description">Description</label>
                    <textarea name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required></textarea>
                </div>
                <div className='form-element'>
                    <label htmlFor="url">Social Media</label>
                    <p className='subtext'>Include a link to a social media profile (YouTube, TikTok, etc.)</p>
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

export default EditCreator;