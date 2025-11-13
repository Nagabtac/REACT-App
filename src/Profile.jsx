import { useState } from "react";

const User = (props) => {
    return <>
    <h1>Hello: {props.username}</h1>
    <h3>Your Role is: {props.role}</h3>
    <h2>Learning ReactJs</h2>
    </>;
}


export default User;