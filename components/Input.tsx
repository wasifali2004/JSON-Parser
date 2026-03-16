"use client";
import React from "react";
import { useState } from "react";

const Input = ({
  setData,
}: {
  setData: (data: {
    original: string;
    compressed: string;
    reduction: number;
    error: string;
  }) => void;
}) => {
  const [jsonData, setJsonData] = useState("");

  const compressJSON = () => {
    try {
      const parsed = JSON.parse(jsonData);
      const original = jsonData;
      const compressed = JSON.stringify(parsed);
      const originalSize = new Blob([original]).size;
      const compressedSize = new Blob([compressed]).size;
      const reduction = originalSize - compressedSize;
      setData({ original, compressed, reduction, error: "" });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Invalid JSON";
      setData({
        original: "",
        compressed: "",
        reduction: 0,
        error: errorMessage,
      });
    }
  };

  return (
    <div className="flex-1 h-96 border border-gray-300 rounded-lg p-4 bg-white">
      <h2 className="text-lg font-semibold mb-2">Input JSON</h2>
      <textarea
        className="w-full h-64 p-2 border border-gray-300 rounded resize-none"
        value={jsonData}
        onChange={(e) => setJsonData(e.target.value)}
        placeholder="Enter JSON here..."
      />
      <button
        onClick={compressJSON}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Compress
      </button>
    </div>
  );
};

export default Input;
