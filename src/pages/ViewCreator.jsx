import { useParams } from "react-router";
import { supabase } from "../client";
import NotFound from "./NotFound";
import { useState, useEffect } from 'react';
import { useNavigate } from "react-router";
import Popup from "../components/Popup";

function ViewCreator() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [creator, setCreator] = useState({});
    const [notFound, setNotFound] = useState(false);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    async function fetchData() {
        const { data, error } = await supabase.from('creators').select().eq('id', id);

        if (error) {
            console.error("Error fetching data:", error);
        } else {
            if (data.length > 0) {
                setCreator(data[0]);
            } else {
                setNotFound(true);
            }

        }
    } 

    useEffect(() => {
        fetchData();
    }, []);

    const togglePopup = () => {
        setIsPopupOpen((prev) => !prev);
    }

    const handleDelete = async (name) => {
        const { error }  = await supabase.from("creators").delete().eq("id", id);

        if (error) {
            console.error("Error deleting creator:", error.message);
        } else {
            alert(`Successfully deleted ${name}`)
        }

        setIsPopupOpen(false);

        navigate('/');
    }


    if (notFound) {
        return <NotFound />;
    }
    
    return(
        <div className="creator-page">
            <div className="creator-section">
                <div className="creator-image">
                    <img src={creator.imageURL} />
                </div>
                <div className="creator-info">
                    <h3>{creator.name}</h3>
                    <p>{creator.description}</p>
                    <div className="creator-link">
                        <a href={creator.url}>Creator site</a>
                    </div>
                </div>
            </div>
            <div className="creator-page-buttons">
                <button className="creator-page-btn-edit" onClick={() => navigate(`/edit-creator/${creator.id}`)}>Edit</button>
                <button className="creator-page-btn-delete" onClick={togglePopup}>Delete</button>
            </div>
            <Popup isOpen={isPopupOpen} onClose={togglePopup}>
                <div className="popup-content">
                    <h3>Delete {creator.name}?</h3>
                    <p>This action cannot be undone.</p>
                    <div className="popup-actions">
                        <button onClick={() => handleDelete(creator.name)} className="confirm-btn">
                            Delete
                        </button>
                        <button onClick={togglePopup} className="cancel-btn">
                            Cancel
                        </button>
                    </div>
                </div>
            </Popup>
        </div>

    )
}

export default ViewCreator;