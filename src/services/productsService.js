import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

const productsRef = collection(db, "products");

const formatProductDoc = (snapshotDoc) => ({
  id: snapshotDoc.id,
  ...snapshotDoc.data(),
});

export const getProducts = async () => {
  try {
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map(formatProductDoc);
  } catch (error) {
    console.error("Error al traer productos:", error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const productRef = doc(productsRef, id);
    const snapshot = await getDoc(productRef);

    if (snapshot.exists()) {
      return formatProductDoc(snapshot);
    }
    return null;
  } catch (error) {
    console.error("Error al traer producto por ID:", error);
    throw error;
  }
};

export const createProduct = async (productData) => {
  try {
    const docRef = await addDoc(productsRef, productData);
    return docRef.id;
  } catch (error) {
    console.error("Error al crear producto:", error);
    throw error;
  }
};

export const getByCategory = async (category) => {
  try {
    const queryRef = category
      ? query(productsRef, where("category", "==", category))
      : productsRef;

    const snapshot = await getDocs(queryRef);
    return snapshot.docs.map(formatProductDoc);
  } catch (error) {
    console.error("Error al filtrar productos:", error);
    throw error;
  }
};
