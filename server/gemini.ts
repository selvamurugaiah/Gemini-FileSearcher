import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import * as path from "path";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or "gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface GeminiFile {
  name: string;
  displayName?: string;
  mimeType?: string;
  sizeBytes?: string;
  createTime?: string;
  updateTime?: string;
  expirationTime?: string;
  sha256Hash?: string;
  uri?: string;
  state?: string;
}

export interface UploadResult {
  success: boolean;
  file?: GeminiFile;
  error?: string;
}

export interface SearchResult {
  success: boolean;
  result?: string;
  sources?: string[];
  error?: string;
}

export async function uploadFileToGemini(
  filePath: string,
  displayName?: string,
  mimeType?: string
): Promise<UploadResult> {
  try {
    const fileBuffer = fs.readFileSync(filePath);
    const fileName = path.basename(filePath);
    
    // Determine MIME type if not provided
    const detectedMimeType = mimeType || getMimeType(fileName);
    
    const uploadResult = await ai.files.upload({
      file: new Blob([fileBuffer], { type: detectedMimeType }),
      config: {
        displayName: displayName || fileName,
        mimeType: detectedMimeType,
      },
    });

    // Wait for file to be processed
    let file = uploadResult;
    while (file.state === "PROCESSING") {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const getResult = await ai.files.get({ name: file.name! });
      file = getResult;
    }

    if (file.state === "FAILED") {
      return {
        success: false,
        error: "File processing failed",
      };
    }

    return {
      success: true,
      file: file as GeminiFile,
    };
  } catch (error) {
    console.error("Error uploading file to Gemini:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

export async function listGeminiFiles(): Promise<GeminiFile[]> {
  try {
    const files: GeminiFile[] = [];
    const listResult = await ai.files.list();
    
    for await (const file of listResult) {
      files.push(file as GeminiFile);
    }
    
    return files;
  } catch (error) {
    console.error("Error listing Gemini files:", error);
    return [];
  }
}

export async function deleteGeminiFile(fileName: string): Promise<boolean> {
  try {
    await ai.files.delete({ name: fileName });
    return true;
  } catch (error) {
    console.error("Error deleting Gemini file:", error);
    return false;
  }
}

export async function searchFiles(
  query: string,
  fileUri?: string
): Promise<SearchResult> {
  try {
    const files = await listGeminiFiles();
    const activeFiles = files.filter((f) => f.state === "ACTIVE");

    if (activeFiles.length === 0) {
      return {
        success: false,
        error: "No files available for search. Please upload some files first.",
      };
    }

    // Build the content parts with file references
    const contentParts: any[] = [];
    const sourcesUsed: string[] = [];

    if (fileUri) {
      // Search specific file
      const targetFile = activeFiles.find((f) => f.uri === fileUri);
      if (targetFile) {
        contentParts.push({
          fileData: {
            fileUri: targetFile.uri,
            mimeType: targetFile.mimeType,
          },
        });
        sourcesUsed.push(targetFile.displayName || targetFile.name);
      }
    } else {
      // Search all active files
      for (const file of activeFiles) {
        if (file.uri) {
          contentParts.push({
            fileData: {
              fileUri: file.uri,
              mimeType: file.mimeType,
            },
          });
          sourcesUsed.push(file.displayName || file.name);
        }
      }
    }

    // Add the query
    contentParts.push({
      text: `Based on the uploaded documents, please answer the following question:\n\n${query}\n\nProvide a clear and comprehensive answer based only on the information found in the documents. If the information is not available in the documents, please say so.`,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: contentParts,
        },
      ],
    });

    const resultText = response.text || "No response generated";

    return {
      success: true,
      result: resultText,
      sources: sourcesUsed,
    };
  } catch (error) {
    console.error("Error searching files:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Search failed",
    };
  }
}

function getMimeType(fileName: string): string {
  const ext = path.extname(fileName).toLowerCase();
  const mimeTypes: Record<string, string> = {
    ".pdf": "application/pdf",
    ".txt": "text/plain",
    ".md": "text/markdown",
    ".html": "text/html",
    ".htm": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".json": "application/json",
    ".xml": "application/xml",
    ".csv": "text/csv",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".xls": "application/vnd.ms-excel",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".ppt": "application/vnd.ms-powerpoint",
    ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  };
  return mimeTypes[ext] || "application/octet-stream";
}
