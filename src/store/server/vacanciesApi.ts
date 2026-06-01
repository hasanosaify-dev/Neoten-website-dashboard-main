import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const vacanciesApi = createApi({
  reducerPath: "vacanciesApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["Vacancies"],
  endpoints: (builder) => ({
    getVacancies: builder.query({
      query: (arg) => ({
        url: `/vacancies`,
        method: "get",
        ...arg,
      }),

      providesTags: ["Vacancies"],
    }),

    getVacanciesById: builder.query({
      query: (id) => ({
        url: `/vacancies/${id}`,
        method: "get",
      }),

      providesTags: ["Vacancies"],
    }),

    addVacancies: builder.mutation({
      query: (body) => ({
        url: `/vacancies/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["Vacancies"],
    }),

    updateVacancies: builder.mutation({
      query: (body) => ({
        url: `/vacancies/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["Vacancies"],
    }),

    deleteVacancies: builder.mutation({
      query: (id) => ({
        url: `/vacancies/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["Vacancies"],
    }),
  }),
});

export const {
  useGetVacanciesQuery,
  useGetVacanciesByIdQuery,
  useAddVacanciesMutation,
  useUpdateVacanciesMutation,
  useDeleteVacanciesMutation,
} = vacanciesApi;
