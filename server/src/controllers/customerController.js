import { getAllCustomers } from "../services/customerService.js";

export const listCustomers = (req, res) => res.json(getAllCustomers());
