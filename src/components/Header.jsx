import React from "react";
import { Clapperboard } from "lucide-react";

const Header = () => {
  return (
    <div className=" background-color py-3 px-5 sticky-top top-0">
      <div className="container d-flex gap-3 align-items-center ">
        <div className="logo gradient-gold rounded-3 d-flex justify-content-center align-items-center">
          <Clapperboard className="bg-text" size={25} />
        </div>
        <div className="d-flex align-items-center">
          <h2 className="gradient-text">Cinema</h2>
          <h2 className="text-foreground">Scope</h2>
        </div>
      </div>
    </div>
  );
};

export default Header;
