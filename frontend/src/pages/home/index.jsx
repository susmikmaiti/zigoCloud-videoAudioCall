import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./index.css"

const HomePage = () => {
    const [roomCode, setRoomCode] = useState('');
    const navigate = useNavigate();

    const handleFormSubmit = (ev) => {
        // console.log(ev);
        ev.preventDefault();
        // console.log(ev);
        if (roomCode) {
            navigate(`/room/${roomCode}`);
        }
    };

    return (
        <div className="home-page">
            <form onSubmit={handleFormSubmit} className="form">
                <div>
                    <label> Enter Room Code :  </label>
                    <input value={roomCode} onChange={(e) => setRoomCode(e.target.value)} type="text" className="text" placeholder="Room Code" required />
                    <div className="buttonDiv">
                        <button className="button" type="submit">JOIN</button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default HomePage;