import { kmeans } from '../models/kmeans.js'
import { parseBlogData } from '../models/convertToJson.js'
import path from 'path'

/**
 * Controller for handling clustering operations.
 */
export class ClusterController {
  /**
   * Handles the k-means clustering request and responds with the cluster data.
   *
   * @param {import('express').Request} req - The request object.
   * @param {import('express').Response} res - The response object.
   * @param {Function} next - The next middleware function.
   */
  async getKmeansCluster (req, res, next) {
    try {
      const dataPath = path.join(process.cwd(), 'src', 'data', 'blogdata.txt')
      const { blogs } = await parseBlogData(dataPath)
      const vectors = blogs.map((b) => b.vector)
      const names = blogs.map((b) => b.name)
      const clusters = kmeans(vectors, 5, 100)
      res.json({ clusters, names })
    } catch (err) {
      next(err)
    }
  }
}
