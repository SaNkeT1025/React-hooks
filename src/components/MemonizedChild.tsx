import React from "react";

const MemonizedChild = React.memo(({ onClick }: { onClick: () => void }) => {
  console.log("ChildButton rendered");
  return <button onClick={onClick}>Child Action</button>;
});

export default MemonizedChild;