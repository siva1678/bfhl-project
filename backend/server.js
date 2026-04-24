const express = require("express");
const cors = require("cors");

const { validateAndClean } = require("./utils/validator");
const { buildGraph } = require("./utils/graph");
const { buildHierarchies } = require("./utils/tree");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/bfhl", (req, res) => {
  const start = Date.now();

  const { data } = req.body;

  // 🔒 Input safety
  if (!Array.isArray(data)) {
    return res.status(400).json({
      error: "Invalid input. 'data' must be an array."
    });
  }

  // 1️⃣ Validation
  const { validEdges, invalid_entries, duplicate_edges } =
    validateAndClean(data);

  // 2️⃣ Graph build
  const { adj, parent } = buildGraph(validEdges);

  // 3️⃣ Tree + summary
  const result = buildHierarchies(adj, parent);

  const response = {
    user_id: "sivaganesh_01012004", // 🔥 CHANGE THIS
    email_id: "sk1678@srmist.edu.in",
    college_roll_number: "RA231003010995",
    hierarchies: result.hierarchies,
    invalid_entries,
    duplicate_edges,
    summary: result.summary
  };

  console.log("Response Time:", Date.now() - start, "ms");

  res.json(response);
});

app.listen(3000, () => console.log("✅ Server running on port 3000"));