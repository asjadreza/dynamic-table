import React, { useEffect, useState } from "react";

export default function DynamicTable({ apiUrl }) {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 👇 New states for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(apiUrl);
        const postData = await response.json();

        console.log("post data", Object.keys(postData))

        if (Array.isArray(postData) && postData.length > 0) {
          setColumns(Object.keys(postData[0]));
          setData(postData);
        } else {
          setError("No data found or unexpected response format.");
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [apiUrl]);

  console.log("Columns", columns)
  console.log("Data", data)

  // 👇 Pagination logic
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading...</p>
      </div>
    );

  if (error) return <p className="text-center text-danger mt-5">{error}</p>;

  return (
    // <div className="container mt-5">
    //   <h2 className="text-center mb-4 fw-bold">Dynamic Data Table</h2>
    //   <div className="table-responsive">
    //     <table className="table table-bordered table-hover">
    //       <thead className="table-light">
    //         <tr>
    //           {columns.map((col) => (
    //             <th key={col} className="text-capitalize">
    //               {col}
    //             </th>
    //           ))}
    //         </tr>
    //       </thead>

    //       <tbody>
    //         {data.map((row, index) => (
    //           <tr key={index}>
    //             {columns.map((col) => (
    //               <td key={col}>
    //                 {typeof row[col] === "object"
    //                   ? JSON.stringify(row[col])
    //                   : String(row[col])}
    //               </td>
    //             ))}
    //           </tr>
    //         ))}
    //       </tbody>
    //     </table>
    //   </div>
    // </div>

    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">Dynamic Data View</h2>

      <div className="border rounded overflow-auto shadow-sm">
        {/* Header Row */}
        <div className="row bg-light fw-semibold border-bottom py-2 text-center">
          {columns.map((col) => (
            <div key={col} className="col border-end text-capitalize">
              {col}
            </div>
          ))}
        </div>

        {/* Data Rows */}
        {data.map((row, index) => (
          <div
            key={index}
            className={`row py-2 text-center ${
              index % 2 === 0 ? "bg-white" : "bg-light"
            }`}
          >
            {columns.map((col) => (
              <div key={col} className="col border-end text-truncate">
                {typeof row[col] === "object"
                  ? JSON.stringify(row[col])
                  : String(row[col])}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 👇 Pagination Controls */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <button
          className="btn btn-outline-primary"
          onClick={handlePrevious}
          disabled={currentPage === 1}
        >
          ← Previous
        </button>

        <span className="fw-semibold">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="btn btn-outline-primary"
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
