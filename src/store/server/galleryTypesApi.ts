import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const galleryTypesApi = createApi({
  reducerPath: "galleryTypesApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["GalleryTypes"],
  endpoints: (builder) => ({
    getGalleryTypes: builder.query({
      query: (arg) => ({
        url: `/gallery-types`,
        method: "get",
        ...arg,
      }),

      providesTags: ["GalleryTypes"],
    }),

    getGalleryTypesById: builder.query({
      query: (id) => ({
        url: `/gallery-types/${id}`,
        method: "get",
      }),

      providesTags: ["GalleryTypes"],
    }),

    addGalleryTypes: builder.mutation({
      query: (body) => ({
        url: `/gallery-types/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["GalleryTypes"],
    }),

    updateGalleryTypes: builder.mutation({
      query: (body) => ({
        url: `/gallery-types/save`,
        method: "post",
        body,
      }),
      invalidatesTags: ["GalleryTypes"],
    }),

    deleteGalleryTypes: builder.mutation({
      query: (id) => ({
        url: `/gallery-types/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["GalleryTypes"],
    }),
  }),
});

export const {
  useGetGalleryTypesQuery,
  useGetGalleryTypesByIdQuery,
  useAddGalleryTypesMutation,
  useUpdateGalleryTypesMutation,
  useDeleteGalleryTypesMutation,
} = galleryTypesApi;
