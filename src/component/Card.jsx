import React from "react";
import profilePic from "../assets/profile.webp";
function Card(){
    function Clicked(){
        alert("follow!")
    }
    return(
            <div>
            <h1 className="heading">Card by React</h1>
        <div className="card">
            <div className="profile">
            <img src={profilePic}  alt=""/>
            </div>
        <h1>Eshaal Siraj!</h1>
        <h2>Becomming Front End Developer</h2>
        <button onClick={Clicked}>Follow</button>
        </div>
    </div>

    );

}
export default Card;