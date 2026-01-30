import { useState, useEffect } from "react";
import "./App.css";
import paperAnimation from "./assets/paperAnimation.gif";

function App() {
  const [showGif, setShowGif] = useState(true);
  const [gifShown, setGifShown] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isErasing, setIsErasing] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);
  const fullText = "asdfghjklkjhgfdsdfgh";

  useEffect(() => {
    if (showGif) {
      setGifShown(true);
      const timer = setTimeout(() => {
        setShowGif(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showGif]);

  useEffect(() => {
    if (gifShown && !showGif && !isErasing) {
      let index = 0;
      const typingInterval = setInterval(() => {
        if (index <= fullText.length) {
          setTypedText(fullText.substring(0, index));
          index++;
        } else {
          clearInterval(typingInterval);
          setTypingComplete(true);
        }
      }, 100);
      return () => clearInterval(typingInterval);
    }
  }, [gifShown, showGif, isErasing]);

  const handleClick = () => {
    if (typingComplete) {
      // Erase first, then show gif
      setIsErasing(true);
      setTypingComplete(false);
      let index = typedText.length;
      const eraseInterval = setInterval(() => {
        if (index >= 0) {
          setTypedText(fullText.substring(0, index));
          index--;
        } else {
          clearInterval(eraseInterval);
          setIsErasing(false);
          setShowGif(true);
        }
      }, 100);
    } else {
      setShowGif(true);
    }
  };

  return (
    <>
      {!showGif ? (
        <>
          {gifShown && typedText && (
            <h1
              style={{
                fontFamily: '"Silkscreen", monospace',
                color: "black",
                fontSize: "4rem",
                fontWeight: 700,
                textShadow: "4px 4px 0px rgba(0,0,0,0.2)",
              }}
            >
              {typedText}
            </h1>
          )}
          {(typingComplete || !gifShown) && (
            <div
              style={{ display: "flex", gap: "20px", justifyContent: "center" }}
            >
              {typingComplete && (
                <button
                  style={{
                    fontFamily: '"Silkscreen", monospace',
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    padding: "16px 32px",
                    backgroundColor: "#ff94cd",
                    color: "#2c3e50",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    boxShadow: "0 6px 0 #f77bbd, 0 8px 8px rgba(0,0,0,0.2)",
                    transition: "transform 0.1s, box-shadow 0.1s",
                    imageRendering: "pixelated",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform = "translateY(4px)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 0 #5fc9a8, 0 4px 4px rgba(0,0,0,0.2)";
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 0 #f77bbd, 0 8px 8px rgba(0,0,0,0.2)";
                  }}
                >
                  Yes
                </button>
              )}
              <button
                onClick={handleClick}
                style={{
                  fontFamily: '"Silkscreen", monospace',
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  padding: "16px 32px",
                  backgroundColor: "white",
                  color: "#2c3e50",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  boxShadow: "0 6px 0 #cccccc, 0 8px 8px rgba(0,0,0,0.2)",
                  transition: "transform 0.1s, box-shadow 0.1s",
                  imageRendering: "pixelated",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = "translateY(4px)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 0 #cccccc, 0 4px 4px rgba(0,0,0,0.2)";
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 0 #cccccc, 0 8px 8px rgba(0,0,0,0.2)";
                }}
              >
                {typingComplete ? "No " : "Click me"}
              </button>
            </div>
          )}
        </>
      ) : (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 99999,
          }}
        >
          <img
            src={paperAnimation}
            alt="Paper animation"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      )}
    </>
  );
}

export default App;
