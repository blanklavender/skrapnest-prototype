import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { useAuth } from './path-to-your-auth-context'; // import your auth context

function PrivateRoute({ component: Component, ...rest }) {
    const { currentUser } = useAuth(); // get current user from auth context
    
    return (
        <Route 
            {...rest} 
            render={props => {
                return currentUser ? <Component {...props} /> : <Redirect to="/signin" />
            }}
        ></Route>
    );
}

export default PrivateRoute;
