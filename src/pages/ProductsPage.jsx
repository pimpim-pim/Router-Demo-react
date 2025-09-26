import React from 'react'
import { useLoaderData } from 'react-router'

export default function ProductsPage() {
  const {products} = useLoaderData();
  return (
    <div>
      ProductsPage
      <img src='https://pbs.twimg.com/media/ENL1MUSVUAA6be4?format=jpg&name=large'/>
      <hr />
      <ul>
        {products.map((product)=>(
          <li key={product.id}>
            {product.id}: {product.title}
            </li>
        ))}
      </ul>
      </div>
  )
}
