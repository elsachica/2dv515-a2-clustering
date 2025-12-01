/**
 * Calculates the Pearson correlation coefficient between two vectors.
 *
 * @param {number[]} vectorA - The first vector.
 * @param {number[]} vectorB - The second vector.
 * @returns {number} The Pearson distance between the two vectors.
 */
function pearson (vectorA, vectorB) {
  const length = vectorA.length
  let sumA = 0
  let sumB = 0
  let sumASquared = 0
  let sumBSquared = 0
  let sumProduct = 0

  for (let i = 0; i < length; i++) {
    const valueA = vectorA[i]
    const valueB = vectorB[i]
    sumA += valueA
    sumB += valueB
    sumASquared += valueA * valueA
    sumBSquared += valueB * valueB
    sumProduct += valueA * valueB
  }

  const numerator = sumProduct - (sumA * sumB / length)
  const denominator = Math.sqrt(
    (sumASquared - (sumA * sumA) / length) *
    (sumBSquared - (sumB * sumB) / length)
  )
  if (denominator === 0) return 0
  return 1.0 - numerator / denominator
}

export default pearson
