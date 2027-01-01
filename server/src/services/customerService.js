const customers = [
    { id: 1, name: "ABC Enterprises", phone: "0000000001" },
    { id: 2, name: "XYZ Traders", phone: "0000000002" },
    { id: 3, name: "PQR Solutions", phone: "0000000003" }
];

// Returns all customers
const getAllCustomers = () => customers;

// Returns a customer matching the given ID
const getCustomerById = (id) => {
    return customers.find((customer) => customer.id === Number(id));
};

// Export both functions
export { getAllCustomers, getCustomerById };