import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export interface ICategoryListItem {
    id: number;
    title: string;
    urlSlug: string;
    priority: number;
    image: string;
}

export const ApiCategories = createApi ({
    reducerPath: "ApiCategoryList",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://lohika.itstep.click/api/Categories",
    }),

    endpoints: (builder) => ({
        getCategoriesList: builder.query<ICategoryListItem[], void>({
            query: () => ({
                url: 'list',
                method: 'GET'
            })
        }),

        deleteCategory: builder.mutation<void, number>({
            query: (id: number) => ({
                url: `delete/${id}`,
                method: 'DELETE'
            })
        }),
    }),
});

export const {useGetCategoriesListQuery, useDeleteCategoryMutation} = ApiCategories;