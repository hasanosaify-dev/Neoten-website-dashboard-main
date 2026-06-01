import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  pageTitle: "",
  activeProject: null,
  activeWarehouse: null,
};

export const appSlice = createSlice({
  name: "appSlice",

  initialState,

  reducers: {
    setPageTitle: (state, action: PayloadAction<any>) => {
      state.pageTitle = action.payload;
    },

    setActiveProject: (state, action: PayloadAction<any>) => {
      state.activeProject = action.payload;
    },

    setActiveWarehouse: (state, action: PayloadAction<any>) => {
      state.activeWarehouse = action.payload;
    },
  },
});

export const { setPageTitle, setActiveProject, setActiveWarehouse } =
  appSlice.actions;
export default appSlice.reducer;
