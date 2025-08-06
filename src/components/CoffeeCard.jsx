import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({coffee,coffees,setCoffees}) => {
    const{name,_id,price,quantity,photo}=coffee;

    const handleDelete=(id)=>{

        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {

     fetch(`http://localhost:5000/coffees/${id}`,{
            method:'DELETE'
          })
          .then(res=>res.json())
          .then(data=>{
            
            if(data.deletedCount){
                Swal.fire({
      title: "Deleted!",
      text: "Your coffee has been deleted.",
      icon: "success"
    });
    const remainCoffees=coffees.filter(coff=>coff._id !==_id);
    setCoffees(remainCoffees);
            }
            console.log(data);
          })
    
  }
});
         
    }
    return (
        <div>
            <div className="card card-side border-2 bg-base-100 shadow-sm">
  <figure>
    <img
      src={photo}
      alt="Movie" />
  </figure>
  <div className="flex my-auto gap-15 mr-3">
    <div className='my-auto space-y-2'>
    <h2 className="card-title">Coffee Name: {name}</h2>
    <p> Quantity: {quantity}</p>
    <p>Price: {price}</p>
    </div>


    <div className="card-actions justify-end">
      <div className="join join-vertical  gap-2">
   <Link to={`/coffeeDetails/${_id}`}>
     <button className="btn join-item">View</button>
   </Link>
   <Link to={`/updateCoffee/${_id}`}>
     <button className="btn join-item">Edit</button>
   </Link>
  <button onClick={()=>handleDelete(_id)} className="btn join-item">X</button>
</div>
    </div>
  </div>
</div>
        </div>
    );
};

export default CoffeeCard;