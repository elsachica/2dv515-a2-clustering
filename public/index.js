document.getElementById('loadBtn').addEventListener('click', async () => {
  const res = await fetch('/api/cluster/kmeans')
  const data = await res.json()
  const clustersDiv = document.getElementById('clusters')
  clustersDiv.innerHTML = ''

  data.clusters.forEach((cluster, i) => {
    const clusterElem = document.createElement('div')
    clusterElem.className = 'cluster'
    clusterElem.innerHTML = `<h2>Kluster ${i + 1} (${cluster.length} bloggar)</h2><ul>${cluster.map(idx => `<li>${data.names[idx]}</li>`).join('')}</ul>`
    clustersDiv.appendChild(clusterElem)
  })
})
