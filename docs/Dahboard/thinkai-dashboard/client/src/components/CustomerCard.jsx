import "./CustomerCard.css";

export default function CustomerCard({

    customer,

    selected,

    onClick,

}) {

    return (

        <div

            className={`customerCard ${selected ? "selected" : ""}`}

            onClick={onClick}

        >

            <div className="avatar">

                {customer.Name?.charAt(0).toUpperCase()}

            </div>

            <div className="details">

                <h3>{customer.Name}</h3>

                <p>{customer.Phone}</p>

            </div>

        </div>

    )

}