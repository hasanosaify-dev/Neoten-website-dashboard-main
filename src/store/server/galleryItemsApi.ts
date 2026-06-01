import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr, multipartHeader } from "./baseQuery";

export const galleryItemsApi = createApi({
  reducerPath: "galleryItemsApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["GalleryItems"],
  endpoints: (builder) => ({
    getGalleryItems: builder.query({
      query: (arg) => ({
        url: `/gallery-items`,
        method: "get",
        ...arg,
      }),

      providesTags: ["GalleryItems"],
    }),

    getGalleryItemsById: builder.query({
      query: (id) => ({
        url: `/gallery-items/${id}`,
        method: "get",
      }),

      providesTags: ["GalleryItems"],
    }),

    addGalleryItems: builder.mutation({
      query: (body) => ({
        url: `/gallery-items/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["GalleryItems"],
    }),

    updateGalleryItems: builder.mutation({
      query: (body) => ({
        url: `/gallery-items/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["GalleryItems"],
    }),

    deleteGalleryItems: builder.mutation({
      query: (id) => ({
        url: `/gallery-items/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["GalleryItems"],
    }),
  }),
});

export const {
  useGetGalleryItemsQuery,
  useGetGalleryItemsByIdQuery,
  useAddGalleryItemsMutation,
  useUpdateGalleryItemsMutation,
  useDeleteGalleryItemsMutation,
} = galleryItemsApi;
