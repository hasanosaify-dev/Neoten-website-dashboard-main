import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const contactMessagesApi = createApi({
  reducerPath: "contactMessagesApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["ContactMessages"],
  endpoints: (builder) => ({
    getContactMessages: builder.query({
      query: (arg) => ({
        url: `/contact-messages`,
        method: "get",
        ...arg,
      }),

      providesTags: ["ContactMessages"],
    }),

    getContactMessagesById: builder.query({
      query: (id) => ({
        url: `/contact-messages/${id}`,
        method: "get",
      }),

      providesTags: ["ContactMessages"],
    }),

    readContactMessages: builder.mutation({
      query: (id) => ({
        url: `/contact-messages/read/${id}`,
        method: "post",
      }),
      invalidatesTags: ["ContactMessages"],
    }),

    deleteContactMessages: builder.mutation({
      query: (id) => ({
        url: `/contact-messages/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["ContactMessages"],
    }),
  }),
});

export const {
  useGetContactMessagesQuery,
  useGetContactMessagesByIdQuery,
  useReadContactMessagesMutation,
  useDeleteContactMessagesMutation,
} = contactMessagesApi;
