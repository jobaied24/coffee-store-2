import React from 'react';
import { Outlet } from 'react-router';
import Headers from './Headers';

const MainLayout = () => {
    return (
        <div className='max-w-5xl mx-auto text-center my-10'>
            <Headers></Headers>
            <Outlet></Outlet>
        </div>
    );
};

export default MainLayout;