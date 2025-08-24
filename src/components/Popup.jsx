import { Fragment } from 'react';

function Popup({ children, onClose, isOpen }) {

    if (!isOpen) return null;
    return(
        <div className="popup-overlay" onClick={onClose}>
            <div className="popup-box" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>x</button>
                {children}
            </div>
        </div>
    )
}

export default Popup;