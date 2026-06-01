import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

import { baseQuery, IErr, multipartHeader } from "./baseQuery";

export const settingsApi = createApi({
  reducerPath: "settingsApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    any
  >,
  tagTypes: ["Settings"],
  endpoints: (builder) => ({
    getSettings: builder.query({
      query: (arg?: any) => ({
        url: `/settings`,
        method: "get",
        ...arg,
      }),

      providesTags: ["Settings"],
    }),

    updateSettings: builder.mutation({
      query: (body) => ({
        url: `/settings/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),

      invalidatesTags: ["Settings"],
    }),
  }),
});

export const { useGetSettingsQuery, useUpdateSettingsMutation } = settingsApi;
