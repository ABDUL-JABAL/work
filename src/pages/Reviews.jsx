import React from 'react';
import { useParams } from 'react-router-dom';


export default function Reviews() {
const { id } = useParams();
// this example uses static mock reviews
const reviews = [
{ id: 1, text: `Great product ${id}!` },
{ id: 2, text: `Works as expected.` },
];
return (
<section className="reviews">
<h3>Reviews for product {id}</h3>
<ul>
{reviews.map(r => <li key={r.id}>{r.text}</li>)}
</ul>
</section>
);
}