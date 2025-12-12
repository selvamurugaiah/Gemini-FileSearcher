import { Router, Request, Response } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import {
  uploadFileToGemini,
  listGeminiFiles,
  searchFiles,
  deleteGeminiFile,
} from "../gemini";

const router = Router();

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
});

// Home page
router.get("/", async (_req: Request, res: Response) => {
  res.render("index", { title: "Home" });
});

// Upload page - GET
router.get("/upload", async (_req: Request, res: Response) => {
  try {
    const files = await listGeminiFiles();
    res.render("upload", { title: "Upload Files", files, message: null, messageType: null });
  } catch (error) {
    res.render("upload", { title: "Upload Files", files: [], message: null, messageType: null });
  }
});

// Upload page - POST
router.post(
  "/upload",
  upload.single("file"),
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        const files = await listGeminiFiles();
        return res.render("upload", {
          title: "Upload Files",
          files,
          message: "No file was uploaded",
          messageType: "error",
        });
      }

      const displayName = req.body.displayName || req.file.originalname;
      const result = await uploadFileToGemini(req.file.path, displayName);

      // Clean up the local file after upload
      fs.unlinkSync(req.file.path);

      const files = await listGeminiFiles();

      if (result.success) {
        res.render("upload", {
          title: "Upload Files",
          files,
          message: `File "${displayName}" uploaded successfully!`,
          messageType: "success",
        });
      } else {
        res.render("upload", {
          title: "Upload Files",
          files,
          message: result.error || "Upload failed",
          messageType: "error",
        });
      }
    } catch (error) {
      console.error("Upload error:", error);
      const files = await listGeminiFiles();
      res.render("upload", {
        title: "Upload Files",
        files,
        message: error instanceof Error ? error.message : "Upload failed",
        messageType: "error",
      });
    }
  }
);

// Search page - GET
router.get("/search", async (_req: Request, res: Response) => {
  try {
    const files = await listGeminiFiles();
    const activeFiles = files.filter((f) => f.state === "ACTIVE");
    res.render("search", { title: "Search Files", files: activeFiles, query: "", error: null });
  } catch (error) {
    res.render("search", { title: "Search Files", files: [], query: "", error: null });
  }
});

// Search page - POST
router.post("/search", async (req: Request, res: Response) => {
  try {
    const { query, fileUri } = req.body;

    if (!query || query.trim() === "") {
      const files = await listGeminiFiles();
      const activeFiles = files.filter((f) => f.state === "ACTIVE");
      return res.render("search", {
        title: "Search Files",
        files: activeFiles,
        query: "",
        error: "Please enter a search query",
      });
    }

    const result = await searchFiles(query, fileUri);

    if (result.success) {
      res.render("results", {
        title: "Search Results",
        query,
        result: result.result,
        sources: result.sources,
        error: null,
      });
    } else {
      res.render("results", {
        title: "Search Results",
        query,
        result: null,
        sources: [],
        error: result.error,
      });
    }
  } catch (error) {
    console.error("Search error:", error);
    res.render("results", {
      title: "Search Results",
      query: req.body.query || "",
      result: null,
      sources: [],
      error: error instanceof Error ? error.message : "Search failed",
    });
  }
});

// Files management page - GET
router.get("/files", async (_req: Request, res: Response) => {
  try {
    const files = await listGeminiFiles();
    res.render("files", { title: "Uploaded Files", files, message: null, messageType: null });
  } catch (error) {
    res.render("files", {
      title: "Uploaded Files",
      files: [],
      message: "Failed to load files",
      messageType: "error",
    });
  }
});

// Delete file - POST
router.post("/files/delete", async (req: Request, res: Response) => {
  try {
    const { fileName } = req.body;

    if (!fileName) {
      const files = await listGeminiFiles();
      return res.render("files", {
        title: "Uploaded Files",
        files,
        message: "No file specified",
        messageType: "error",
      });
    }

    const success = await deleteGeminiFile(fileName);
    const files = await listGeminiFiles();

    if (success) {
      res.render("files", {
        title: "Uploaded Files",
        files,
        message: "File deleted successfully",
        messageType: "success",
      });
    } else {
      res.render("files", {
        title: "Uploaded Files",
        files,
        message: "Failed to delete file",
        messageType: "error",
      });
    }
  } catch (error) {
    console.error("Delete error:", error);
    const files = await listGeminiFiles();
    res.render("files", {
      title: "Uploaded Files",
      files,
      message: error instanceof Error ? error.message : "Delete failed",
      messageType: "error",
    });
  }
});

export default router;
