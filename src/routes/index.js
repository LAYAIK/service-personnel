// import AuthApiRoute from "./AuthRoute.js";
import structureRoutes from "./structureRoute.js";
import personnelRoutes from "./personnelRoute.js";
import typePersonnelRoutes from "./typePersonnelRoute.js";


const ApiRoutes = (app) => {
    // app.use(AuthApiRoute); // Route pour l'authentification
    app.use(typePersonnelRoutes);
    app.use(structureRoutes);
    app.use(personnelRoutes); 
};
export default ApiRoutes