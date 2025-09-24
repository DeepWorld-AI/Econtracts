var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
const API_URL = "https://api-inference.huggingface.co/models/impira/layoutlm-document-qa";
const headers = {
    Authorization: `Bearer ${process.env.REACT_APP_HUGGINGFACE_TOKEN || 'your-token-here'}`,
};
const PdfExtractor = () => {
    const [output, setOutput] = useState(null);
    const [question, setQuestion] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);
    const convertImageToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };
    const query = (payload) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const response = yield fetch(API_URL, {
                method: "POST",
                headers,
                body: JSON.stringify(payload),
            });
            const data = yield response.json();
            setOutput(data);
        }
        catch (error) {
            console.error("Error querying the API:", error);
        }
    });
    const handleSubmit = () => __awaiter(void 0, void 0, void 0, function* () {
        if (!selectedImage) {
            alert("Please select an image!");
            return;
        }
        try {
            const base64Image = yield convertImageToBase64(selectedImage);
            const payload = {
                inputs: {
                    image: base64Image.split(",")[1],
                    question,
                },
            };
            yield query(payload);
        }
        catch (error) {
            console.error("Error converting image:", error);
        }
    });
    return (_jsxs("div", { className: "p-4", children: [_jsx("h1", { className: "text-xl font-bold mb-4", children: "LayoutLM Document QA" }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block font-medium mb-2", children: "Upload an Image:" }), _jsx("input", { type: "file", accept: "image/*", onChange: (e) => setSelectedImage(e.target.files ? e.target.files[0] : null) })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { className: "block font-medium mb-2", children: "Enter a Question:" }), _jsx("input", { type: "text", value: question, onChange: (e) => setQuestion(e.target.value), className: "border border-gray-300 p-2 rounded w-full" })] }), _jsx("button", { onClick: handleSubmit, className: "bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600", children: "Submit" }), output && (_jsxs("div", { className: "mt-4 p-4 border border-gray-300 rounded", children: [_jsx("h2", { className: "text-lg font-bold mb-2", children: "Response:" }), _jsx("pre", { className: "bg-gray-100 p-2 rounded", children: JSON.stringify(output, null, 2) })] }))] }));
};
export default PdfExtractor;
