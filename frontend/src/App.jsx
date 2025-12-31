import React from "react";
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState("login");
  const token = localStorage.getItem("token");

  if (token) {
    return <Dashboard />;
  }

  return (
    <div>
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
    </div>
  );
}

export default App;
