"use client";

import DynamicTable from "../../components/DynamicTable";

export default function DynamicTablePage() {
  // You can switch this API anytime — the table adapts automatically
  const API_URL = "https://jsonplaceholder.typicode.com/posts";

  return (
    <div>
      <DynamicTable apiUrl={API_URL} />
    </div>
  );
}
