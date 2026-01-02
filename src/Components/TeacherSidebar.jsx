import React from "react";
import { Link } from "react-router-dom";

const TeacherSidebar = () => {
  return (
    <div className="bg-light shadow border min-vh-100 p-3">
      <h5 className="text-center text-dark mb-4">Teacher Panel</h5>
      <div className="list-group list-group-flush shadow border-top border-bottom">
        <Link to="/teacherHome" className="list-group-item list-group-item-action list-group-item-primary">
          Dashboard
        </Link>

        <Link to="/borrowBooks" className="list-group-item list-group-item-action list-group-item-success mt-1">
          Borrow Book
        </Link>
 
      </div>
    </div>
  );
};

export default TeacherSidebar;
