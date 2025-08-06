import { createContext, useState } from "react";
import runChat from "../config/gemini.js";

export const Context = createContext();

const ContextProvider = (props) => {
    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const delayPara = (index, nextWord) => {
        // Optional: for animation
    };

    const onSent = async (prompt) => {
        // Use prompt parameter if provided, otherwise use input state
        const currentPrompt = prompt || input;

        // Don't proceed if there's no prompt
        if (!currentPrompt.trim()) {
            return;
        }

        setResultData("");
        setLoading(true);
        setShowResult(true);
        setRecentPrompt(currentPrompt); // Use currentPrompt consistently
        setPrevPrompts(prev => [...prev, currentPrompt]); // Use currentPrompt consistently

        try {
            const response = await runChat(currentPrompt); // Use currentPrompt for API call
            let formatted = response;

            // Bold formatting: **text**
            formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");

            // Headers: ###, ##, #
            formatted = formatted.replace(/^### (.*$)/gim, "<h3>$1</h3>");
            formatted = formatted.replace(/^## (.*$)/gim, "<h2>$1</h2>");
            formatted = formatted.replace(/^# (.*$)/gim, "<h1>$1</h1>");

            // Bullet points: * item
            formatted = formatted.replace(/^\* (.*$)/gim, "<li>$1</li>");

            // Wrap list items in <ul> (if any exist)
            if (formatted.includes("<li>")) {
                formatted = "<ul>" + formatted + "</ul>";
            }

            // Replace line breaks with <br>
            formatted = formatted.replace(/\n/g, "<br>");

            setResultData(formatted.trim());
        } catch (error) {
            console.error("Error generating response:", error);
            setResultData("An error occurred while fetching the response.");
        } finally {
            setLoading(false);
            setInput(""); // Clear input after sending
        }
    };

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
    };

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;