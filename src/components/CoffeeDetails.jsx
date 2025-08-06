import React from 'react';
import { useLoaderData } from 'react-router';

const CoffeeDetails = () => {
    const coffeeData=useLoaderData();
        const{name,_id,price,quantity,photo,details,supplier,test}=coffeeData;
         console.log(coffeeData)
    return (
        <div>
             <div>
            <div className="card  card-side flex w-3/4 mx-auto my-10 justify-around border-2 bg-base-100 shadow-sm">
  <figure>
    <img
      src={photo}
      alt="Movie" />
  </figure>
  <div className="flex my-auto gap-15 mr-3">
    <div className='my-auto space-y-2'>
    <h2 className="card-title text-2xl font-semibold">Coffee Name: {name}</h2>
    <p> Quantity: {quantity}</p>
    <p className='text-xl font-semibold'>Price: {price} $</p>
    <p>test: {test}</p>
    <p>supplier: {supplier}</p>
    <p>details: {details}</p>

    </div>
  </div>
</div>
        </div>
        </div>
    );
};

export default CoffeeDetails;