# Blog Clustering – K-means with Pearson Similarity

This project implements K-means clustering using Pearson similarity on a blog dataset. The results are presented in a web client via a REST API.

## Features

- **K-means Clustering with Pearson Similarity:** The algorithm groups blogs based on word frequencies, using Pearson distance as the similarity measure.
- **Runs on Blog Data:** The algorithm is executed on the provided blog dataset (`src/data/blogdata.txt`) with 5 clusters.
- **Iteration:** The algorithm runs for a specified number of iterations (default: 100).
- **Result Presentation:** The result is returned as a list of clusters, each containing the assigned blogs.
- **REST Web Service:**  
  - The client sends a request to the server (`/api/cluster/kmeans`).
  - The server responds with JSON data.
  - The client decodes and displays the clusters in the browser.

## Getting Started

### Installation

1. Clone the repository and install dependencies:
   ```sh
   npm install
   ```

2. Start the server:
   ```sh
   npm run dev
   ```

3. Open your browser and go to [http://localhost:3002](http://localhost:3002).

### Usage

- Click the **"Show clusters"** button to fetch and display the blog clusters.
- The clusters are shown as lists of blog names in each group.

## File Structure

- `src/models/kmeans.js` – K-means algorithm with Pearson distance.
- `src/models/pearson.js` – Pearson distance calculation.
- `src/models/convertToJson.js` – Parser for `blogdata.txt`.
- `src/controller/clusterController.js` – API controller.
- `src/routes/clusterRouter.js` – API router.
- `public/index.js` – Client-side JS for fetching and displaying clusters.
- `public/style.css` – Basic styling.
- `src/views/index.ejs` – Main web client page.

## Requirements Fulfilled

- [x] K-means with Pearson similarity.
- [x] Runs on blog data with 5 clusters.
- [x] Iteration stops after a specified number of rounds.
- [x] Results presented as a list of clusters and their assignments.
- [x] REST API with JSON response and client GUI.

## Notes

- The algorithm is non-deterministic, so results may vary between runs.