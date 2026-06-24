import React, { useRef, useState } from "react";
import Artist from "./Artist";

export default function ArtistMenu() {
  const [artists, setArtists] = useState([{ id: 1, name: "Elvin" }]);
  const [name, setName] = useState("");

  //   const [next, setNext] = useState(2);
  const next = useRef(2);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  //   console.log("Rendered");

  const addArtist = () => {
    const newArtist = { id: next.current, name: name };
    setArtists([...artists, newArtist]);//push back
    // setArtists([newArtist,...artists ]); //push front

    setName("");
    //setNext(next + 1);
    next.current += 1;
  };

  const deleteArtist=(id)=>{
    const filteredArtists=artists.filter(a=>a.id!==id);
    setArtists(filteredArtists);
  }

  return (
    <div>
      <h1>All Artists</h1>
      <section>
        <input value={name} onChange={handleNameChange} />
        <button onClick={addArtist}>Add Artist</button>
      </section>
      <ul>
        {artists.map((a) => (
          <Artist artist={a} deleteArtist={deleteArtist} />
        ))}
      </ul>
    </div>
  );
}
