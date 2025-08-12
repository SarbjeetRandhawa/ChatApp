import React from "react";
import "./detail.css";
function detail() {
  return (
    <div className="detail">
      <div className="user">
        <img src="./avatar.png" alt="" />
        <h2>Jane Doe</h2>
        <p>
          Lorem ipsum, dolor sit amet 
        </p>
      </div>

      <div className="info">
        <div className="option">
          <div className="title">
            <span>Chat Setting</span>
            <img src="./arrowUp.png" alt="" />
          </div>
        </div>

        <div className="option">
          <div className="title">
            <span>Privacy & Help</span>
            <img src="./arrowUp.png" alt="" />
          </div>
        </div>

        <div className="option">
          <div className="title">
            <span>Shared Photos</span>
            <img src="./arrowDown.png" alt="" />
          </div>
          <div className="photos">
            <div className="photoitems">
              <div className="photodetail">
                <img
                  src="./pexels-alexisricardoalaurin-7429193.jpg"
                  alt="" 
                />
                <span>img_2024.png</span>
              </div>
              <img src="./download.png" alt="" className="icon"/>
            </div>
            <div className="photoitems">
              <div className="photodetail">
                <img
                  src="./pexels-alexisricardoalaurin-7429193.jpg"
                  alt=""  
                />
                <span>img_2024.png</span>
              </div>
              <img src="./download.png" alt="" className="icon"/>
            </div>
            <div className="photoitems">
              <div className="photodetail">
                <img
                  src="./pexels-alexisricardoalaurin-7429193.jpg"
                  alt=""  
                />
                <span>img_2024.png</span>
              </div>
              <img src="./download.png" alt="" className="icon"/>
            </div>
            <div className="photoitems">
              <div className="photodetail">
                <img
                  src="./pexels-alexisricardoalaurin-7429193.jpg"
                  alt="" 
                />
                <span>img_2024.png</span>
              </div>
              <img src="./download.png" alt="" className="icon"/>
            </div>
            
          </div>
        </div>

        <div className="option">
          <div className="title">
            <span>Shared Files</span>
            <img src="./arrowUp.png" alt="" />
          </div>
        </div>

        <button>Block User</button>
        <button className="logout">Log out</button>

      </div>
    </div>
  );
}

export default detail;
