import React, { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import { data } from 'react-router';
import Swal from 'sweetalert2';

const SignUp = () => {

  const { createUser } = useContext(AuthContext)

  const handleUser = e => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const { email, password, ...userProfile } = Object.fromEntries(formData.entries());

    console.log(email, password, userProfile);
    createUser(email, password)
      .then(result => {
        console.log(result.user);

        fetch('http://localhost:5000/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(userProfile)
        })
          .then(res => res.json())
          .then(data => {
            if (data.insertedId) {
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Your work has been saved",
                showConfirmButton: false,
                timer: 1500
              });
            }
            console.log(data);
          
          })
      })
      .catch(error => {
        console.log(error);
      })
  }

  return (
    <div className="card bg-base-100 w-full mx-auto my-20 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className='text-2xl font-semibold'>Sign Up Now</h1>

        <form onSubmit={handleUser} className="fieldset">
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="name" />
          <label className="label">Address</label>
          <input type="text" name='address' className="input" placeholder="address" />
          <label className="label">Phone</label>
          <input type="text" name='phone' className="input" placeholder="Phone" />
          <label className="label">Photo</label>
          <input type="text" name='photo' className="input" placeholder="Photo URL" />
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Sign up</button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;