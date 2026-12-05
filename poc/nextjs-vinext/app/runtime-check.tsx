"use client";

import { useState } from "react";

export default function RuntimeCheck() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Button interaction count: <strong>{count}</strong></p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Test client interaction
      </button>
    </div>
  );
}
