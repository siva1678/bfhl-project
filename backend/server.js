const express = require("express");
const cors = require("cors");

const { validateAndClean } = require("./utils/validator");
const { buildGraph } = require("./utils/graph");
const { buildHierarchies } = require("./utils/tree");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Root route (for testing in browser)
app.get("/", (req, res) => {
  res.send("BFHL API is running 🚀");
});

// ✅ Main API
app.post("/bfhl", (req, res) => {
  const start = Date.now();

  try {
    const { data } = req.body;

    // 🔒 Input safety
    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "'data' must be an array of strings"
      });
    }

    // 🔍 Debug (optional — remove in final submission)
    console.log("Incoming data:", data);
    console.log("Type:", typeof data);

    // 1️⃣ Validation
    const {
      validEdges,
      invalid_entries,
      duplicate_edges
    } = validateAndClean(data);

    // 2️⃣ Graph build
    const { adj, parent } = buildGraph(validEdges);

    // 3️⃣ Tree + summary
    const result = buildHierarchies(adj, parent);

    // ✅ Final response
    const response = {
      is_success: true,
      user_id: "sivaganesh_01012004",   // ⚠️ update if needed
      email_id: "sk1678@srmist.edu.in",
      college_roll_number: "RA231003010995",
      hierarchies: result.hierarchies,
      invalid_entries,
      duplicate_edges,
      summary: result.summary
    };

    console.log("Response Time:", Date.now() - start, "ms");

    return res.status(200).json(response);

  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      is_success: false,
      error: "Internal Server Error"
    });
  }
});

// ✅ IMPORTANT: dynamic port (for deployment)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});