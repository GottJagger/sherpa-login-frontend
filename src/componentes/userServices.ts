// userServices.ts
import { useDispatch } from 'react-redux';
import { auth, db, createUserWithEmailAndPassword, doc, setDoc, signInWithEmailAndPassword, browserLocalPersistence, getDoc } from '../firebase';
import { setPersistence, browserSessionPersistence, signOut } from "firebase/auth";
import { ValidateAccess } from '../actions/actionsApi';

//Registro de roles de usuarios
export const registerCompany = async (email: string, password: string, fullName: string, phone: string, direccion: string, razonSocial: string, nit: string) => {

    try {
        console.log("Registering company...");
        // Crea el usuario en Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Verifica si hay un usuario
        if (!user) {
            throw new Error("Error: No se pudo obtener el usuario.");
        }

        // Guarda la información del usuario en Firestore en la colección "company"
        await setDoc(doc(db, "company", user.uid), {
            email: email,
            fullName: fullName,
            phone: phone,
            // Agrega los campos adicionales aquí
            nit: nit,
            razonSocial: razonSocial,
            direccion: direccion,
            createdAt: new Date().toISOString(),
            role: "company"
        });
        console.log("Company registered successfully:", user);
        return user; // Devuelve el usuario creado
    } catch (error: any) {
        // Captura el error específico de correo electrónico en uso
        if (error.code === "auth/email-already-in-use") {
            throw new Error("El correo electrónico ya está en uso.");
        } else {
            throw error; // Lanza otros errores para manejarlos en otros lugares si es necesario
        }
    }
};
//TODO: al momento de tener la vista de gestion de usuarios lo que debemos hacer es llamar esta funcion para que se guarde como arreglo dentro de company en la base de datos y en la collection de users
export const registerUser = async (email: string, password: string, fullName: string, phone: string, direccion: string, razonSocial: string, nit: string) => {
    try {
        // Crea el usuario en Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Verifica si hay un usuario
        if (!user) {
            throw new Error("Error: No se pudo obtener el usuario.");
        }

        // Guarda la información del usuario en Firestore en la colección "company"
        await setDoc(doc(db, "users", user.uid), {
            email: email,
            fullName: fullName,
            phone: phone,
            // Agrega los campos adicionales aquí
            nit: nit,
            razonSocial: razonSocial,
            direccion: direccion,
            createdAt: new Date().toISOString(),
            role: "User"
        });

        return user; // Devuelve el usuario creado
    } catch (error: any) {
        // Captura el error específico de correo electrónico en uso
        if (error.code === "auth/email-already-in-use") {
            throw new Error("El correo electrónico ya está en uso.");
        } else {
            throw error; // Lanza otros errores para manejarlos en otros lugares si es necesario
        }
    }
};

//login de roles de usuarios
export const loginCompany = async (email: string, password: string, nit: string) => {
    try {
        console.log("Logging in company...");

        // Configura la persistencia de sesión
        await setPersistence(auth, browserLocalPersistence);

        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        if (!user) {
            throw new Error("Error: El usuario no existe.");
        }

        const userDoc = await getDoc(doc(db, "company", user.uid));
        if (!userDoc.exists()) {
            throw new Error("Error: El usuario no pertenece a la colección 'company'.");
        }

        const userData = userDoc.data();
        if (userData?.nit !== nit) {
            signOut(auth);
            throw new Error("Error: El NIT no coincide.");
        }

        console.log("Company logged in successfully:", user);

        return user;
    } catch (error: any) {
        console.error("Error logging in company:", error);
        throw error;
    }
};
export const loginUser = async (email: string, password: string) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        if (!user) {
            throw new Error("Error: El usuario no existe.");
        }

        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (!userDoc.exists()) {
            throw new Error("Error: El usuario no pertenece a la colección 'users'.");
        }

        return user;
    } catch (error: any) {
        throw error;
    }
};


