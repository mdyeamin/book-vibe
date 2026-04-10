import React from 'react';
import Nav from '../components/shared/nav/Nav';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <Nav/>
            <Outlet/>
        </div>
    );
};

export default Root;