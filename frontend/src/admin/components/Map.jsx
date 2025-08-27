import React from "react";

const Map = ({ latitude, longitude }) => {
  if (!latitude || !longitude) return <p>No location available</p>;

  return (
    <iframe
      width="100%"
      height="300"
      style={{ border: 0 }}
      loading="lazy"
      allowFullScreen
      src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
    ></iframe>
  );
};

export default Map;
