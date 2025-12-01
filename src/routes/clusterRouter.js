import express from 'express'
import { ClusterController } from '../controller/clusterController.js'

export const router = express.Router()

const controller = new ClusterController()

router.get('/kmeans', (req, res, next) => {
  controller.getKmeansCluster(req, res, next)
})
