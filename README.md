# 🚀 BFHL Hierarchy Analyzer

## 📌 Overview
This project is a Full Stack Application that processes hierarchical relationships (e.g., `A->B`) and converts them into structured tree representations.

It validates inputs, detects cycles, handles duplicates, and generates summary insights using a REST API.

---

## 🎯 Problem Statement
Given an array of node relationships:["A->B", "A->C", "B->D"]

The system should:
- Validate inputs
- Build hierarchical trees
- Detect cycles
- Identify duplicates
- Return structured JSON output

---

## 🛠 Tech Stack

| Layer       | Technology        |
|------------|------------------|
| Backend     | Node.js, Express |
| Frontend    | HTML, CSS, JavaScript |
| Hosting     | Render (Backend), Netlify (Frontend) |

---

## 📡 API Endpoint

---

## 📥 Sample Input

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
{
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "A": {
          "B": { "D": {} },
          "C": {}
        }
      },
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
