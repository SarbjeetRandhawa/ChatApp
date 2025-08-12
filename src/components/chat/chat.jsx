import {React, useEffect, useRef} from "react";
import "./chat.css";
import EmojiPicker from "emoji-picker-react";
import { useState } from "react";


function chat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const handleEmoji = (e) => {
    setText((prev) => prev + e.emoji);
  };

  const endRef = useRef(null);

  useEffect(() => {
    
    endRef.current?.scrollIntoView({behaviour:"smooth"})
  
    
  }, [])
  
  

  return (
    <div className="chat">
      <div className="top">
        <div className="user">
          <img src="./avatar.png" alt="" />
          <div className="text">
            <span>Jane Doe</span>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
        <div className="icon">
          <img src="./phone.png" alt="" />
          <img src="./video.png" alt="" />
          <img src="./info.png" alt="" />
        </div>
      </div>

      <div className="center">
        <div className="msg">
          <img src="./avatar.png" alt="" />
          <div className="text">
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
              ab commodi aliquid maxime. Soluta tempore, vel reiciendis suscipit
              amet ratione!
            </p>
            <span>1 min ago</span>

          </div>
          
        </div>

        <div className="msg own">
          
          <div className="text">
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
              ab commodi aliquid maxime. Soluta tempore, vel reiciendis suscipit
              amet ratione!
            </p>
            <span>1 min ago</span>

          </div>
          
        </div>

        <div className="msg">
          <img src="./avatar.png" alt="" />
          <div className="text">
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
              ab commodi aliquid maxime. Soluta tempore, vel reiciendis suscipit
              amet ratione!
            </p>
            <span>1 min ago</span>

          </div>
          
        </div>

        <div className="msg own">
          
          <div className="text">
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
              ab commodi aliquid maxime. Soluta tempore, vel reiciendis suscipit
              amet ratione!
            </p>
            <span>1 min ago</span>

          </div>
          
        </div>

        <div className="msg">
          <img src="./avatar.png" alt="" />
          <div className="text">
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
              ab commodi aliquid maxime. Soluta tempore, vel reiciendis suscipit
              amet ratione!
            </p>
            <span>1 min ago</span>

          </div>
          
        </div>

        <div className="msg own">
          
          <div className="text">
            <img src="./pexels-alexisricardoalaurin-7429193.jpg" alt="" />
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
              ab commodi aliquid maxime. Soluta tempore, vel reiciendis suscipit
              amet ratione!
            </p>
            <span>1 min ago</span>

          </div>
          
        </div>

        <div ref={endRef}></div>
      </div>

      <div className="bottom">
        <div className="icons">
          <img src="./img.png" alt="" />
          <img src="./camera.png" alt="" />
          <img src="./mic.png" alt="" />
        </div>

        <input
          type="text"
          placeholder="type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="emojis">
          <img
            src="./emoji.png"
            alt=""
            onClick={() => setOpen((prev) => !prev)}
          />
          <div className="picker">
            <EmojiPicker open={open} onEmojiClick={handleEmoji} />
          </div>
        </div>

        <button className="sendbtn">Send</button>
      </div>
    </div>
  );
}

export default chat;
