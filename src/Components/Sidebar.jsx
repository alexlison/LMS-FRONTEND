import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-light shadow border min-vh-100 p-3">
      <h5 className="text-center text-dark mb-4">Admin Panel</h5>
      <div className="list-group list-group-flush shadow border-top border-bottom">
        <Link to="/adminHome" className="list-group-item list-group-item-action list-group-item-primary">
          Dashboard
        </Link>
        <Link to="/viewStudents" className="list-group-item list-group-item-action list-group-item-success">
          Students
        </Link>
        <Link to="/viewBooks" className="list-group-item list-group-item-action list-group-item-info">
          Books
        </Link>
        <Link to="/addTeacher" className="list-group-item list-group-item-action list-group-item-info">
          Teacher
        </Link>
        <Link to="/assignBooks" className="list-group-item list-group-item-action list-group-item-warning">
          Assign Books
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
