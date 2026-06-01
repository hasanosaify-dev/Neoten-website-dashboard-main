import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const faqsApi = createApi({
  reducerPath: "faqsApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["FAQs"],
  endpoints: (builder) => ({
    getFAQs: builder.query({
      query: (arg) => ({
        url: `/faqs`,
        method: "get",
        ...arg,
      }),

      providesTags: ["FAQs"],
    }),

    getFAQsById: builder.query({
      query: (id) => ({
        url: `/faqs/${id}`,
        method: "get",
      }),

      providesTags: ["FAQs"],
    }),

    addFAQs: builder.mutation({
      query: (body) => ({
        url: `/faqs/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["FAQs"],
    }),

    updateFAQs: builder.mutation({
      query: (body) => ({
        url: `/faqs/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["FAQs"],
    }),

    deleteFAQs: builder.mutation({
      query: (id) => ({
        url: `/faqs/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["FAQs"],
    }),
  }),
});

export const {
  useGetFAQsQuery,
  useGetFAQsByIdQuery,
  useAddFAQsMutation,
  useUpdateFAQsMutation,
  useDeleteFAQsMutation,
} = faqsApi;
