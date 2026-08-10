import { useEffect, useState } from "react";
import api from "../services/api";

import CustomerCard from "./CustomerCard";

import "./CustomerList.css";

export default function CustomerList({
    selectedCustomer,
    setSelectedCustomer,
}) {

    const [customers, setCustomers] = useState([]);

    useEffect(() => {

        loadCustomers();

    }, []);

    async function loadCustomers() {

        try {

            const res = await api.get("/customers");

            setCustomers(res.data);

        } catch (err) {

            console.log(err);

        }

    }

    return (

        <div className="customerList">

            <h2>Customers</h2>

            <div className="customers">

                {
                    customers.map(customer => (

                        <CustomerCard

                            key={customer._id}

                            customer={customer}

                            selected={
                                selectedCustomer?.Phone === customer.Phone
                            }

                            onClick={() => {

                                setSelectedCustomer(customer);

                            }}

                        />

                    ))
                }

            </div>

        </div>

    )

}