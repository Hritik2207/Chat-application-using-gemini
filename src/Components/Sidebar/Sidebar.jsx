import React, {useContext, useState} from 'react';
import './Sidebar.css'
import {assets} from "../../assets/assets.js";
import {Context} from "../../context/Context"; // Changed 'context' to 'Context'

const Sidebar = () => {

    const[expanded, setExpanded] = useState(false);
    const { onSent, prevPrompts, setRecentPrompt } = useContext(Context); // Changed 'context' to 'Context'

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
                    {prevPrompts.map((item, index) => {
                        console.log('Prompt item:', item); // Debug log
                        return(
                            <div key={index} className="recent-entry" onClick={() => setRecentPrompt(item)}> {/* Added click handler */}
                                <img src={assets.message_icon} alt="" />
                                <p>{item && item.trim() ? item.slice(0, 18) : "New conversation"}...</p> {/* Check for empty strings too */}
                            </div>
                        )
                    })}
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
                    {expanded && <p>Settings</p>} {/* Fixed typo: 'Setting' to 'Settings' */}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;