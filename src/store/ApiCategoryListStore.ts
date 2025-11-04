import {configureStore} from "@reduxjs/toolkit";
import {ApiCategories} from "../services/categories/ApiCategory.ts";

export const ApiCategoriesStore = configureStore({
    reducer: {
        [ApiCategories.reducerPath]: ApiCategories.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(ApiCategories.middleware),
});