import { RouterProvider } from "@tanstack/react-router";
import React from "react";
import { router } from "./router/router";
import AnimatedCursor from "react-animated-cursor";

const App = () => {
  return (
    <>
      <RouterProvider router={router} />

      <AnimatedCursor
        innerSize={8}
        outerSize={20}
        innerStyle={{
          background: "white",
        }}
        outerStyle={{
          background: "rgba( 232, 232, 232, 0.25 )",
          backdropFilter: "invert(100%)",
        }}
        trailingSpeed={3}
        clickables={[".cursor-allowed", "button", "a" , "button", "input" , "select" , "textArea"]}
      />
    </>
  );
};

export default App;
