import { useState } from 'react';
import data from '../assets/Products.json';
import Product from './Product';

function Home(){
    const [products]=useState(data);
    return(
        <div className=" bg-[#FFF3E0] p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {products.map((products)=>(
                <Product key={products.id} product={products}  />
            ))}
        </div>
    )
}

export default Home;