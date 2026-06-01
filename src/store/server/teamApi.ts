import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr, multipartHeader } from "./baseQuery";

export const teamApi = createApi({
  reducerPath: "teamApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["TeamMember"],
  endpoints: (builder) => ({
    getTeamMembers: builder.query({
      query: (arg) => ({
        url: `/team-members`,
        method: "get",
        ...arg,
      }),

      providesTags: ["TeamMember"],
    }),

    getTeamMemberById: builder.query({
      query: (id) => ({
        url: `/team-members/${id}`,
        method: "get",
      }),

      providesTags: ["TeamMember"],
    }),

    addTeamMembers: builder.mutation({
      query: (body) => ({
        url: `/team-members/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["TeamMember"],
    }),

    updateTeamMembers: builder.mutation({
      query: (body) => ({
        url: `/team-members/save`,
        method: "post",
        body,
        headers: multipartHeader,
      }),
      invalidatesTags: ["TeamMember"],
    }),

    deleteTeamMembers: builder.mutation({
      query: (id) => ({
        url: `/team-members/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["TeamMember"],
    }),
  }),
});

export const {
  useGetTeamMembersQuery,
  useGetTeamMemberByIdQuery,
  useAddTeamMembersMutation,
  useUpdateTeamMembersMutation,
  useDeleteTeamMembersMutation,
} = teamApi;
