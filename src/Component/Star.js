import React from "react";
import range from './util';
import { FaStar } from "react-icons/fa";
import './Star.css';

function StarRating() {
    const [rating, setRating] = React.useState(0);
    const [hover, setHover] = React.useState(0);

    function handleOver(index) {
        setHover(index);
    }

    function handleDown() {
        setHover(rating);
    }

    function handleClick(index) {
        setRating(index);
    }

    return (
        <div className="starContainer">
            {
                range(10).map((num, index) => {
                    index += 1;
                    return (<FaStar key={index} className={index <= (hover || rating) ? "active" : "inactive"} onMouseEnter={() => handleOver(index)} onMouseLeave={() => handleDown()} onClick={() => handleClick(index)} />)
                })
            }
        </div>
    )
}

export default StarRating;