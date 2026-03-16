import React from "react";

const Output = ({
  data,
}: {
  data: {
    original: string;
    compressed: string;
    reduction: number;
    error: string;
  };
}) => {
  return (
    <div className="flex-1 h-96 border border-gray-300 rounded-lg p-4 bg-white">
      <h2 className="text-lg font-semibold mb-2">Output</h2>
      {data.error && <p className="text-red-500 mb-2">Error: {data.error}</p>}
      {data.compressed && (
        <>
          <div className="mb-2">
            <p>Original Size: {new Blob([data.original]).size} bytes</p>
            <p>Compressed Size: {new Blob([data.compressed]).size} bytes</p>
            <p>Bytes Reduced: {data.reduction} bytes</p>
          </div>
          <textarea
            className="w-full h-48 p-2 border border-gray-300 rounded resize-none"
            value={data.compressed}
            readOnly
          />
        </>
      )}
    </div>
  );
};

export default Output;
