import React, {useState} from 'react';
import './Sidebar.css'
import {assets} from "../../assets/assets.js";

const Sidebar = () => {

    const[expanded, setExpanded] = useState(false);

    return (
        <div className="sidebar">
            <div className="top">
                <img onClick={()=>setExpanded(prev=>!prev)} className="menu" src={assets.menu_icon} alt="Menu icon" />
                <div className="new-chat">
                    <img src={assets.plus_icon} alt="" />
                    {expanded && <p>New Chat</p>}
                </div>
                {expanded && <div className="recent">
                    <p className="recent-title">Recent</p>
                    <div className="recent-entry">
                        <img src={assets.message_icon} alt="" />
                        <p>What is react ...</p>
                    </div>
                </div>}

            </div>
            <div className="bottom">
                <div className="bottom-item recent-entry">
                    <img src={assets.question_icon} alt=""/>
                    {expanded && <p>Help</p>}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.history_icon} alt=""/>
                    {expanded && <p>Activity</p>}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.setting_icon} alt=""/>
                    {expanded && <p>Setting</p>}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;