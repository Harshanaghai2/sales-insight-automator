const express = require("express")
const multer = require("multer")
const { handleUpload } = require("../controllers/uploadController")

const router = express.Router()

const upload = multer({ dest: "uploads/" })

/**
 * @swagger
 * /api/upload:
 *   post:
 *     summary: Upload sales CSV or Excel file
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               email:
 *                 type: string
 */

router.post("/", upload.single("file"), handleUpload)

module.exports = router