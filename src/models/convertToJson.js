import fs from 'fs/promises'

/**
 * Läser blogdata.txt och returnerar ett JSON-objekt.
 *
 * @param {string} filePath - Sökvägen till txt-filen.
 * @returns {Promise<object[]>} Array av bloggar med namn och vektorer.
 */
export async function parseBlogData (filePath) {
  const raw = await fs.readFile(filePath, 'utf-8')
  const lines = raw.trim().split('\n')
  const headers = lines[0].split('\t').slice(1)
  const blogs = []

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split('\t')
    const name = cols[0]
    const vector = cols.slice(1).map(Number)
    blogs.push({ name, vector })
  }

  return { headers, blogs }
}
