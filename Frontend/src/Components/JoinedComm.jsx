import api from "../api";
import React, { useEffect, useState } from "react";
import CommList from "./CommList";
import "../assets/css/Home.css";

function JoinedComm({ user }) {
  const id = user?.id;
  const [joinedCommunity, setJoinedCommunity] = useState([]);

  const getJoinedComm = async () => {
    try {
      const response = await api.get("/community/joined", {
        params: { id },
      });
      setJoinedCommunity(response.data);
    } catch (err) {
      console.error("Failed to fetch joined communities", err);
    }
  };

  useEffect(() => {
    if (id) getJoinedComm();
  }, [id]);

  return (
    <div className="home-div">
      <div id="community-head">Joined Communities</div>

      <div className="communities">
        {joinedCommunity.map((community) => (
          <CommList
            key={community._id}
            id={community._id}
            name={community.name}
            desc={community.description}
            user={user}
          />
        ))}
      </div>
    </div>
  );
}

export default JoinedComm;
