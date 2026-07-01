import { useSelector } from "react-redux";

function MyProfile(){

    const profile = useSelector(
        state=>state.auth.profile
    );

    return(
        <>
            <h2>My Profile</h2>

            <p>Username : {profile.login}</p>

            <p>Email : {profile.email}</p>

            <p>First Name : {profile.firstName}</p>

            <p>Last Name : {profile.lastName}</p>
        </>
    )
}

export default MyProfile;