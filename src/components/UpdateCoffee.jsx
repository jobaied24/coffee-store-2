import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {
    const coffeeData=useLoaderData();
    const{name,_id,price,quantity,photo,details,supplier,test}=coffeeData;

    const handleUpdateCoffee=e=>{
        e.preventDefault();
        const form=e.target;
        const formData=new FormData(form);
        const updatedData=Object.fromEntries(formData.entries());
        console.log(updatedData);

        fetch(`http://localhost:5000/coffees/${_id}`,{
            method:'PUT',
            headers:{
                'Content-Type':'application/json',
                    
            },
            body:JSON.stringify(updatedData)
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.modifiedCount){
                Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your coffee updated successfully",
  showConfirmButton: false,
  timer: 1500
});
            }
            console.log(data);
        })
    }
    return (
         <div className='my-10'>
            <h1 className='text-3xl my-5'>Update Coffee</h1>

            <form onSubmit={handleUpdateCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5 my-10'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Name</label>
                        <input type="text" className="input w-full" name='name' defaultValue={name} placeholder="Coffee name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Quantity</label>
                        <input type="text" className="input w-full" name='quantity' defaultValue={quantity} placeholder="Coffee quantity" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">details</label>
                        <input type="text" className="input w-full" name='details' defaultValue={details} placeholder="Coffee details" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Supplier</label>
                        <input type="text" className="input w-full" name='supplier' defaultValue={supplier} placeholder="Coffee supplier" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Test</label>
                        <input type="text" className="input w-full" name='test' defaultValue={test} placeholder="Coffee test" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Price</label>
                        <input type="text" className="input w-full" name='price' defaultValue={price} placeholder="Coffee price" />
                    </fieldset>

                </div>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                    <label className="label">Photo</label>
                    <input type="text" className="input w-full" name='photo' defaultValue={photo} placeholder="Photo URL" />
                </fieldset>
                <input type="submit" className="btn w-full my-5 py-7 " value="Update Coffee" />
            </form>

        </div>
    );
};

export default UpdateCoffee;