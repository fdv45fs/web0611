import React, { useState } from "react";
import SearchForm from "./components/SearchForm";
import ResultTable from "./components/ResultTable";
import AddUser from "./components/AddUser";

export default function App() {
  const [kw, setKeyword] = useState("");
  const [newUser, setNewUser] = useState(null);
  return (
    <div className="app-container">
      <SearchForm onChangeValue={setKeyword} />
      <AddUser onAdd={setNewUser} />
      <ResultTable keyword={kw} user={newUser} onAdded={() => setNewUser(null)} />
    </div>
  );
}

