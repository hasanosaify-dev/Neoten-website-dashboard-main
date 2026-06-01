import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const mainApi = createApi({
  reducerPath: "mainApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["Main"],
  endpoints: (builder) => ({
    instancePost: builder.mutation({
      query: ({ url, body }) => ({
        url,
        method: "post",
        body,
      }),
    }),

    getExportedFile: builder.mutation({
      query: ({ url, params, method = "get" }) => ({
        url,
        method,
        params,
        responseHandler: (response) => response.blob(),
      }),
    }),
  }),
});

export const { useGetExportedFileMutation, useInstancePostMutation } = mainApi;
