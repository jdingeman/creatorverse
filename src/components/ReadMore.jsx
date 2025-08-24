import { Sanitizer } from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router';

const ReadMore = ({ id, children }) => {
    const text = children;
    const [isTooLong, setIsTooLong] = useState(false);

    if (text.length > 100) {
        setIsTooLong(true);
    }

    const navigate = useNavigate();

    return(
        <p>
            {isTooLong ? text.slice(0, 100) : text}
            <span
                onClick={navigate(`/view-creator/${id}`)}
                className="read-more"
            >
                {isTooLong ? "...read more" : ""}

            </span>
        </p>
    );
};

const Content = ({ children }) => {
    return(
        <div>
            <ReadMore>
                {children}
            </ReadMore>
        </div>
    );
};

export default Content;