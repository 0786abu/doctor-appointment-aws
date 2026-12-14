import express from "express";
import { createContact, deleteContact, getContacts } from "../controller/contactController.js";


const ContactRounter = express.Router();

ContactRounter.route("/create").post(createContact)
ContactRounter.route("/getcontacts").get(getContacts)
ContactRounter.route("/delete/:id").delete(deleteContact)

export default ContactRounter;