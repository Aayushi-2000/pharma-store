import { FETCH_ALL_MEDICINES, FETCH_MEDICINE_BY_ID, FETCH_MEDICINE_BY_PATTERN, SAVE_MEDICINE } from "../constants/MedicineActionConstants";
import { fetchAll, fetchById, fetchByPattern, save } from "../services/MedicineService";

export const saveMedicine=(medicine)=>async(dispatch)=>{
    try {
        const response= await save(medicine);
        dispatch({
            type:SAVE_MEDICINE,
            payload:response.data
        });
        return Promise.resolve();
    } catch (error) {
        console.log(error);
        return Promise.reject(error);
    }
}
export const fetchAllMedicines=(medicine)=>async(dispatch)=>{
    try {
        const response= await fetchAll(medicine);
        dispatch({
            type:FETCH_ALL_MEDICINES,
            payload:response.data
        });
        
    } catch (error) {
        console.log(error);
    
    }
}
export const fetchMedicineById=(medicine)=>async(dispatch)=>{
    try {
        const response= await fetchById(medicine);
        dispatch({
            type:FETCH_MEDICINE_BY_ID,
            payload:response.data
        });
        
    } catch (error) {
        console.log(error);
        
    }
}

export const fetchMedicineBypattern=(pattern)=>async(dispatch)=>{
try {
     const response= await fetchByPattern(pattern);
     dispatch({
        type:FETCH_MEDICINE_BY_PATTERN,
        payload:response.data
    });
} catch (error) {
    console.log(error);
    
}
}