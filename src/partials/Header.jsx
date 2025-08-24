import { useNavigate } from 'react-router';

function Header() {
    const navigate = useNavigate();
    return(
        <>
            <div className="header">
                <img src="/astronaut.svg" alt="astronaut" width="100" height="100"/>
                <h1>Creatorverse</h1>
            </div>
            <div className="header-buttons">
                <button
                    onClick={() => navigate('/')}>View All Creators</button>
                <button
                    onClick={() => navigate('/add-creator')}>Add New Creator</button>
            </div>
        </>

    )
}

export default Header;