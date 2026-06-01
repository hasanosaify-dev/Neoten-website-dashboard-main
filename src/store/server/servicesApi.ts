import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr, multipartHeader } from "./baseQuery";

export const servicesApi = createApi({
  reducerPath: "servicesApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["Services"],
  endpoints: (builder) => ({
    getServices: builder.query({
      query: (arg) => ({
        url: `/services`,
        method: "get",
        ...arg,
      }),

      providesTags: ["Services"],
    }),

    getServicesById: builder.query({
      query: (id) => ({
        url: `/services/${id}`,
        method: "get",
      }),

      providesTags: ["Services"],
    }),

    addServices: builder.mutation({
      query: (body) => ({
        url: `/services/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["Services"],
    }),

    updateServices: builder.mutation({
      query: (body) => ({
        url: `/services/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["Services"],
    }),

    deleteServices: builder.mutation({
      query: (id) => ({
        url: `/services/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["Services"],
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetServicesByIdQuery,
  useAddServicesMutation,
  useUpdateServicesMutation,
  useDeleteServicesMutation,
} = servicesApi;
