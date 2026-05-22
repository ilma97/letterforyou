import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <div className="paper">
                <div className="letter">
                    <p>Hi,sayang</p>
                    <p>
                        happy birthday buu, selamat yaa kamu udah berhasil bertahan melewati satu bab kehidupan.
                        sekarang kamu akan memasuki satu bab lagi.
                        Akan ada banyak cerita indah yang menanti kamu sayang.



                    </p>Aku tau sekarang kita lagi jauh, tapi aku berdoa semoga Allah selalu melindungi kamu dimanapun kamu berada.
                    jangan lupa jaga kesehatan ya
                    <p> 
                    </p>aku kangen kamu,tinggal berapa bulan lagii sih tapi rasanya lama bangett sayang.
                    <p>
                        
                    </p>
                    <p style={{ textAlign: "right" }}>from,</p>
                    <p style={{ textAlign: "right" }}>ilma</p>
                </div>
            </div>

            <div className="title">
                <p>Needs more?</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/thanks-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">Thanks</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/you-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">You</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/promise-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">Promise</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/hope-letter.png")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">Hope</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;
