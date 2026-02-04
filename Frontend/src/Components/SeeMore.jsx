import React, { useEffect, useState } from "react";
import "../assets/css/SeeMore.css";
import Members from "./Members";
import { Link, useLocation, useParams } from "react-router-dom";
import api from "../api";

function SeeMore() {
  const { id } = useParams();
  const location = useLocation();
  const last = location.pathname.split("/").pop();
  const [requestArr, setRequestArr] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get(`/project/${id}`, {
          params: { last }
        });
        setRequestArr(response.data.reqArr);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (id) fetchData();
  }, [id, last]);

  return (
    <div className="dashboard">
      <header>Projects / My projects</header>

      <div className="request_box">
        <Link to={`/app/project/${id}`} className="request-button">
          Join Requests
        </Link>

        <p>
          <Link to={`/app/project/${id}/team`} className="member-button">
            <i className="bx bx-group"></i> View Team Members
          </Link>
        </p>

        <div className="request_list">
          <ul>
            {requestArr.length > 0 ? (
              requestArr.map((userId) => (
                <Members key={userId} userId={userId} PId={id} />
              ))
            ) : last === "team" ? (
              <center>No Team Members Found</center>
            ) : (
              <center>No Request Members Found</center>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SeeMore;
