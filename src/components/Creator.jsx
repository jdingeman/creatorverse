import { useNavigate } from 'react-router';
import { useState } from 'react';
import Popup from './Popup';
import { supabase } from '../client';

function Creator({ id, name, URL, description, imageURL }) {

    const navigate = useNavigate();

    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const togglePopup = () => {
        setIsPopupOpen((prev) => !prev);
    }

    const handleDelete = async () => {
        const { error }  = await supabase.from("creators").delete().eq("id", id);

        if (error) {
            console.error("Error deleting creator:", error.message);
        } else {
            alert(`Successfully deleted ${name}`)
        }

        setIsPopupOpen(false);
        window.location.reload();
    }

    const renderDescription = () => {
        if (description.length > 100) {
            return(
                <>
                    {description.slice(0,100)}
                            <a href="#" onClick={(e) => {e.preventDefault();
                                                        navigate(`/view-creator/${id}`)}}> ...see more</a>
                </>
                )
        } else {
            return(description);
        }
        
    }

    
    return(
        <article className="creator-card">
            <header>
                <img src={imageURL} 
                    onClick={() => navigate(`/view-creator/${id}`)} />
            </header>
            <div>
                <h2>{name}</h2>
            </div>
            <div className="creator-description">
                {renderDescription()}
            </div>
            <div className="creator-buttons-container">
                <a className="creator-button" href={`/edit-creator/${id}`}>
                    <img src="/pencil.svg" width="16" height="16" /> 
                </a>
                <a className="creator-button" 
                    onClick={togglePopup}>
                    <img src="/delete.svg" width="16" height="16" />
                </a>
                <a 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="creator-button" href={URL}>
                    <img src="/link-out.svg" width="16" height="16" />
                </a>
            </div>
            <Popup isOpen={isPopupOpen} onClose={togglePopup}>
                <div className="popup-content">
                    <h3>Delete {name}?</h3>
                    <p>This action cannot be undone.</p>
                    <div className="popup-actions">
                        <button onClick={handleDelete} className="confirm-btn">
                            Delete
                        </button>
                        <button onClick={togglePopup} className="cancel-btn">
                            Cancel
                        </button>
                    </div>
                </div>
            </Popup>
        </article>
    )
}

export default Creator;