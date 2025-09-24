import React, { useState } from "react";

const API_URL =
  "https://api-inference.huggingface.co/models/impira/layoutlm-document-qa";
const headers = {
  Authorization: `Bearer ${process.env.REACT_APP_HUGGINGFACE_TOKEN || 'your-token-here'}`,
};

interface QueryPayload {
  inputs: {
    image: string;
    question: string;
  };
}

const PdfExtractor: React.FC = () => {
  const [output, setOutput] = useState<any>(null);
  const [question, setQuestion] = useState<string>("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const convertImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const query = async (payload: QueryPayload) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      setOutput(data);
    } catch (error) {
      console.error("Error querying the API:", error);
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage) {
      alert("Please select an image!");
      return;
    }

    try {
      const base64Image = await convertImageToBase64(selectedImage);
      const payload: QueryPayload = {
        inputs: {
          image: base64Image.split(",")[1],
          question,
        },
      };
      await query(payload);
    } catch (error) {
      console.error("Error converting image:", error);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">LayoutLM Document QA</h1>
      <div className="mb-4">
        <label className="block font-medium mb-2">Upload an Image:</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setSelectedImage(e.target.files ? e.target.files[0] : null)
          }
        />
      </div>
      <div className="mb-4">
        <label className="block font-medium mb-2">Enter a Question:</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="border border-gray-300 p-2 rounded w-full"
        />
      </div>
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Submit
      </button>
      {output && (
        <div className="mt-4 p-4 border border-gray-300 rounded">
          <h2 className="text-lg font-bold mb-2">Response:</h2>
          <pre className="bg-gray-100 p-2 rounded">
            {JSON.stringify(output, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default PdfExtractor;
