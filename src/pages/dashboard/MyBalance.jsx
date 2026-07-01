import { useSelector } from "react-redux";

function MyBalance(){

    const balance = useSelector(
        state=>state.auth.balance
    );

    const wallet = balance.values?.find(
        item=>item.preferred
    );

    return(
        <>
            <h2>My Balance</h2>

            <h3>
                {wallet?.symbol}
                {" "}
                {wallet?.cash?.value}
            </h3>

            <h4>
                Bonus :
                {" "}
                {wallet?.bonus?.value}
            </h4>

        </>
    )
}

export default MyBalance;