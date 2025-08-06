import React from 'react';
import { NavLink } from 'react-router';

const Headers = () => {
    return (
        <div className='flex gap-5 justify-center'>
               <NavLink to='/'>Home</NavLink>
            <NavLink to='/addCoffee'>Add Coffee</NavLink>
         
        </div>
    );
};

export default Headers;