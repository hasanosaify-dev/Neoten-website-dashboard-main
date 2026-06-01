import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr, multipartHeader } from "./baseQuery";

export const slidesApi = createApi({
  reducerPath: "slidesApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["Slides"],
  endpoints: (builder) => ({
    getSlides: builder.query({
      query: (arg) => ({
        url: `/slides`,
        method: "get",
        ...arg,
      }),

      providesTags: ["Slides"],
    }),

    getSlidesById: builder.query({
      query: (id) => ({
        url: `/slides/${id}`,
        method: "get",
      }),

      providesTags: ["Slides"],
    }),

    addSlides: builder.mutation({
      query: (body) => ({
        url: `/slides/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["Slides"],
    }),

    updateSlides: builder.mutation({
      query: (body) => ({
        url: `/slides/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["Slides"],
    }),

    deleteSlides: builder.mutation({
      query: (id) => ({
        url: `/slides/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["Slides"],
    }),
  }),
});

export const {
  useGetSlidesQuery,
  useGetSlidesByIdQuery,
  useAddSlidesMutation,
  useUpdateSlidesMutation,
  useDeleteSlidesMutation,
} = slidesApi;
