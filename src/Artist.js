import React from "react";

export default function Artist({ artist, deleteArtist }) {
  return (
    <li key={artist.id}>
      <span>
        <b>{artist.id}</b>
      </span>
      : {artist.name}
      <button
        onClick={() => {
          deleteArtist(artist.id);
        }}
      >
        Remove Artist
      </button>
    </li>
  );
}
