import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

function PasswordGenerator() {

  const [password, setpassword] = useState("abcde");
  const [length, setlength] = useState(5);
  const [neednumber, setneednumber] = useState(false);
  const [needchar, setneedchar] = useState(false);

  function passwordcreater() {

    let str = "abcdefghijklmnopqrstuvwxyz";

    if (neednumber) str += "0123456789";

    if (needchar) str += "@#%^&*(){}[]?/";

    let ans = "";

    for (let i = 0; i < length; i++) {
      ans += str[Math.floor(Math.random() * str.length)];
    }

    setpassword(ans);
  }

  useEffect(() => {
    passwordcreater();
  }, [length, neednumber, needchar]);

  return (
    <>
      <h1>{password}</h1>

      <input
        type="range"
        min={5}
        max={50}
        value={length}
        onChange={(event) => setlength(event.target.value)}
      ></input>

      <label>Length {length}</label>

      <input
        type="checkbox"
        defaultChecked={neednumber}
        onChange={() => setneednumber(!neednumber)}
      ></input>

      <label>Number</label>

      <input
        type="checkbox"
        defaultChecked={needchar}
        onChange={() => setneedchar(!needchar)}
      ></input>

      <label>Character</label>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<PasswordGenerator></PasswordGenerator>);