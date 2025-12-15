import React from 'react';


const Card = ({ title, value }) => (
<div className="bg-white shadow p-4 rounded border-l-4 border-purple-700">
<h3 className="text-gray-500">{title}</h3>
<p className="text-2xl font-bold text-purple-700">{value}</p>
</div>
);


export default Card;