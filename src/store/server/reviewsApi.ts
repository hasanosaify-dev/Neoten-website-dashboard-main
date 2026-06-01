import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const reviewsApi = createApi({
  reducerPath: "reviewsApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["Reviews"],
  endpoints: (builder) => ({
    getReviews: builder.query({
      query: (arg) => ({
        url: `/reviews`,
        method: "get",
        ...arg,
      }),

      providesTags: ["Reviews"],
    }),

    getReviewsById: builder.query({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: "get",
      }),

      providesTags: ["Reviews"],
    }),

    addReviews: builder.mutation({
      query: (body) => ({
        url: `/reviews/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["Reviews"],
    }),

    updateReviews: builder.mutation({
      query: (body) => ({
        url: `/reviews/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["Reviews"],
    }),

    deleteReviews: builder.mutation({
      query: (id) => ({
        url: `/reviews/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["Reviews"],
    }),
  }),
});

export const {
  useGetReviewsQuery,
  useGetReviewsByIdQuery,
  useAddReviewsMutation,
  useUpdateReviewsMutation,
  useDeleteReviewsMutation,
} = reviewsApi;
