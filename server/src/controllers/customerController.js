import { getAllCustomers, getCustomerById} from "../services/customerService.js";

export const listCustomers = (req, res) => res.json(getAllCustomers());

export const getCustomer = (req,res)=>{
    const customer = getCustomerById(req.params.id);

    if(!customer){
        return res.status(404).json({
            error:" Customer not found"
        });
    }
    return res.json(customer);
};


