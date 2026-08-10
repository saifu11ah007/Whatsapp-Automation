import { useState } from "react";
import "./Dashboard.css";

import CustomerList from "../components/CustomerList";
import ChatWindow from "../components/ChatWindow";

export default function Dashboard() {

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <div className="dashboard">

      <div className="sidebar">

        <CustomerList
          selectedCustomer={selectedCustomer}
          setSelectedCustomer={setSelectedCustomer}
        />

      </div>

      <div className="chat">

        <ChatWindow
          selectedCustomer={selectedCustomer}
        />

      </div>

    </div>
  );
}