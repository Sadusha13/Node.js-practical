import { addNewContact,
   getContacts, 
   getcontactwithID,
   updateContact,
   deleteContact} from "../controllers/crmController.js";

const routes = (app) => {

    app.route('/contact')
       // get all contacts
        .get((req, res, next) => {
            console.log(`Request from: ${req.originalUrl}`);
            console.log(`Request type: ${req.method}`);
            next();
        }, getContacts)
      //get a new contact
        .post(addNewContact);

    app.route('/contact/:contactId')
      
      //get specific contact by id
        .get(getcontactwithID)
      //update specific contact by id
        .put(updateContact)

      //delete specific contact by id
        .delete(deleteContact);

};

export default routes;