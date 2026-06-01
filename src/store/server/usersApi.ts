import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr, multipartHeader } from "./baseQuery";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["Users", "Roles"],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: (arg) => {
        return {
          url: `/users`,
          method: "get",
          ...arg,
        };
      },
      providesTags: ["Users"],
    }),

    getUsersById: builder.query({
      query: (id) => {
        return {
          url: `/users/${id}`,
          method: "get",
        };
      },
      providesTags: ["Users"],
    }),

    addUsers: builder.mutation({
      query: (body) => {
        return {
          url: `/users/save`,
          method: "post",
          body,
          headers: multipartHeader,
        };
      },
      invalidatesTags: ["Users"],
    }),

    updateUsers: builder.mutation({
      query: (body) => {
        return {
          url: `/users/save`,
          method: "post",
          body,
          headers: multipartHeader,
        };
      },
      invalidatesTags: ["Users"],
    }),

    updateUserStatus: builder.mutation({
      query: (body) => ({
        url: `/users/update-status/${body.id}`,
        method: "post",
        body,
      }),
      invalidatesTags: ["Users"],
    }),

    deleteUsers: builder.mutation({
      query: (id) => ({
        url: `/users/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUsersByIdQuery,
  useAddUsersMutation,
  useUpdateUsersMutation,
  useDeleteUsersMutation,
  useUpdateUserStatusMutation,
} = usersApi;
