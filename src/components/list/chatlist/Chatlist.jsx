import React from "react";
import AddUser from "./addUser/addUser";
import "./chatlist.css";
import { useState } from "react";

function chatlist() {
  const [addmode, setAddmode] = useState(false);
  return (
    <div className="chatlist">
      <div className="search">
        <div className="searchbar">
          <img src="./search.png" alt="" />
          <input type="text" placeholder="search" />
        </div>
        <img
          src={addmode ? "./minus.png" : "./plus.png"}
          alt=""
          className="add"
          onClick={() => setAddmode((prev) => !prev)}
        />
      </div>

      <div className="item">
        <img src="./avatar.png" alt="" />
        <div className="texts">
          <span>jane doe</span>
          <p>hello</p>
        </div>
      </div>

      <div className="item">
        <img src="./avatar.png" alt="" />
        <div className="texts">
          <span>jane doe</span>
          <p>hello</p>
        </div>
      </div>

      <div className="item">
        <img src="./avatar.png" alt="" />
        <div className="texts">
          <span>jane doe</span>
          <p>hello</p>
        </div>
      </div>

      <div className="item">
        <img src="./avatar.png" alt="" />
        <div className="texts">
          <span>jane doe</span>
          <p>hello</p>
        </div>
      </div>
      {addmode && <AddUser />}
      
    </div>
  );
}

export default chatlist;
