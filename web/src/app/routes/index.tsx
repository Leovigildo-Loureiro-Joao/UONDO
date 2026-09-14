import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RoleRouter } from './roleRoutes';
import { PublicRoutes } from './PublicRoutes';

export const RoutesSystem=()=>{
    return  <BrowserRouter>
            <Routes>
                <Route path='/*' element={
                    <PublicRoutes/>
                }/>
                 <Route path='/*' element={
                    <RoleRouter/>
                }/>
                 
            </Routes>
        </BrowserRouter>
    
}