import React from 'react';


const Table = ({ columns, data }) => (
<table className="min-w-full border border-gray-200">
<thead className="bg-purple-100">
<tr>
{columns.map((col) => <th key={col} className="px-4 py-2 text-left text-purple-700 font-bold">{col}</th>)}
</tr>
</thead>
<tbody>
{data.map((row, idx) => (
<tr key={idx} className="border-t">
{columns.map(col => <td key={col} className="px-4 py-2">{row[col]}</td>)}
</tr>
))}
</tbody>
</table>
);


export default Table;