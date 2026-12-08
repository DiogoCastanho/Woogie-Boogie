/**
 * @file Web server of the Woogie Boogie Video Club.
 * Phase 1: serves the static part of the website (www folder).
 * Phase 2: will also mount the REST API routes (routes folder).
 * @author Diogo Castanho
 * @author Afonso Costa
 */

"use strict";

const path = require("path");
const express = require("express");

/** @type {number} Port where the server listens. */
const PORT = process.env.PORT || 3000;

const app = express();

// Static pages (HTML, CSS, images and client scripts).
app.use(express.static(path.join(__dirname, "www")));

// Lucide icon font, referenced by the pages as ../node_modules/lucide-static.
app.use(
  "/node_modules/lucide-static",
  express.static(path.join(__dirname, "node_modules", "lucide-static")),
);

app.listen(PORT, () => {
  console.log(`Woogie Boogie Video Club em http://localhost:${PORT}`);
});
