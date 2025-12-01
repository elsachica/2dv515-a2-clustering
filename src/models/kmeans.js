import pearson from './pearson.js'

/**
 * K-means clustering with Pearson distance.
 *
 * @param {number[][]} data - Array of blog vectors (arrays of word counts).
 * @param {number} k - Number of clusters.
 * @param {number} maxIterations - Max number of iterations.
 * @returns {object[]} Array of clusters with their assigned indices.
 */
export function kmeans (data, k, maxIterations = 100) {
  const nWords = data[0].length
  const nBlogs = data.length

  const min = Array(nWords).fill(Infinity)
  const max = Array(nWords).fill(-Infinity)
  for (let i = 0; i < nBlogs; i++) {
    for (let j = 0; j < nWords; j++) {
      if (data[i][j] < min[j]) min[j] = data[i][j]
      if (data[i][j] > max[j]) max[j] = data[i][j]
    }
  }

  const centroids = []
  for (let c = 0; c < k; c++) {
    const centroid = []
    for (let i = 0; i < nWords; i++) {
      centroid.push(Math.random() * (max[i] - min[i]) + min[i])
    }
    centroids.push(centroid)
  }

  let assignments = new Array(nBlogs).fill(-1)

  for (let iter = 0; iter < maxIterations; iter++) {
    const newAssignments = []
    for (let i = 0; i < nBlogs; i++) {
      let bestDist = Infinity
      let bestCluster = -1
      for (let c = 0; c < k; c++) {
        const dist = pearson(centroids[c], data[i])
        if (dist < bestDist) {
          bestDist = dist
          bestCluster = c
        }
      }
      newAssignments[i] = bestCluster
    }

    assignments = newAssignments

    for (let c = 0; c < k; c++) {
      const clusterMembers = []
      for (let i = 0; i < nBlogs; i++) {
        if (assignments[i] === c) clusterMembers.push(data[i])
      }
      if (clusterMembers.length === 0) continue
      const newCentroid = []
      for (let j = 0; j < nWords; j++) {
        let sum = 0
        for (let m = 0; m < clusterMembers.length; m++) {
          sum += clusterMembers[m][j]
        }
        newCentroid[j] = sum / clusterMembers.length
      }
      centroids[c] = newCentroid
    }
  }

  const clusters = Array.from({ length: k }, () => [])
  for (let i = 0; i < nBlogs; i++) {
    clusters[assignments[i]].push(i)
  }

  return clusters
}
