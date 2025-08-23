import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    grievances: [],
    status: 'idle',
    error: null,
};

const grievanceSlice = createSlice({
    name: 'grievances',
    initialState,
    reducers: {
        addGrievance: (state, action) => {
            state.grievances.push(action.payload);
        },
        removeGrievance: (state, action) => {
            state.grievances = state.grievances.filter(
                grievance => grievance.id !== action.payload
            );
        },
        setStatus: (state, action) => {
            state.status = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
});

export const {
    addGrievance,
    removeGrievance,
    setStatus,
    setError,
} = grievanceSlice.actions;

export default grievanceSlice.reducer;