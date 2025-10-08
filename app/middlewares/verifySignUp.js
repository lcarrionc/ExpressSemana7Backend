import db from "../models/index.js";

// Extraemos la constatnte ROLES y el modelo User del objeto db
const { ROLES, user: User } = db;

/**
 * Middleware para verificar si el nombre de usuario o correo electrónico ya están en uso.
 */
export const checkDuplicateUsernameOrEmail = async (req, res, next) => {
    try {
        // Buscamos un usuario con el mismo nombre de usuario proporcionado en la solicitud
        const userByUsername = await User.findOne({
            where: { username: req.body.username },
        });

        // Si encontramos un usuario con ese nombre de usuario, respondemos con un error 400
        if (userByUsername) {
            return res.status(400).json({ message: "¡El nombre de usuario ya está en uso!" });
        }

        // Buscamos un usuario con el mismo correo electrónico proporcionado en la solicitud
        const userByEmail = await User.findOne({
            where: { email: req.body.email },
        });

        // Si encontramos un usuario con ese correo electrónico, respondemos con un error 400
        if (userByEmail) {
            return res.status(400).json({ message: "¡El correo electrónico ya está en uso!" });
        }
        
        // Si no hay conflictos, pasamos al siguiente middleware
        next();
    }catch (error) {
        // En caso de error en la bd u otro, respondemos con un error del servidor 
        res.status(500).json({ message: error.message });   
    }
};

/**
 *  Middleware para verificar si los roles proporcionados existen en la lista de roles permitidos.
 */
export const checkRolesExisted = (req, res, next) => {
    // verificamos si se proporcionaron roles en la solicitud
    if (req.body.roles) {
        // Iteramos sobre cada rol proporcionado
        for (const role of req.body.roles) {
            // Si el rol no está en la lista de roles permitidos, respondemos con un error 400
            if (!ROLES.includes(role)) {
                return res.status(400).json({ message: `¡El rol ${role} no existe!` });
            }
        }
    }

    // Si todos los roles son válidos o no se proporcionaron roles, pasamos al siguiente middleware
    next();
};