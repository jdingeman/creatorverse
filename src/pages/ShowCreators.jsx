import { supabase } from "../client";
import { useState, useEffect } from 'react';
import Creator from "../components/Creator";
import NoCreators from "../components/NoCreators";
import Popup from "../components/Popup";

function ShowCreators() {

    const [creatorList, setCreatorList] = useState([]);
    const [isEmpty, setIsEmpty] = useState(false);

    async function fetchData() {
        const { data, error } = await supabase.from('creators').select();

        if (error) {
            console.error("Error fetching data:", error);
        } else {
            if (data.length > 0)
            {
                setCreatorList(data);
            } else {
                setIsEmpty(true);
            }
            
        }
    } 

    useEffect(() => {
        fetchData();
    }, [creatorList.length]);





    if (isEmpty) {
        return <NoCreators />
    }

    return(
        <>
            <div className="creator-list">
                {creatorList.map((creator) => (
                    <Creator 
                        key={creator.id}
                        id={creator.id}
                        name={creator.name}
                        imageURL={creator.imageURL}
                        description={creator.description}
                        URL={creator.url} 
                        />
                ))}
            </div>

        </>
            
    )
}

export default ShowCreators;