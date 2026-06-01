import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { baseQuery, IErr } from "./baseQuery";

export const jobApplicationsApi = createApi({
  reducerPath: "jobApplicationsApi",
  baseQuery: fetchBaseQuery(baseQuery) as unknown as BaseQueryFn<
    string | FetchArgs,
    unknown,
    IErr,
    {}
  >,
  tagTypes: ["JobApplications"],
  endpoints: (builder) => ({
    getJobApplications: builder.query({
      query: (arg) => ({
        url: `/job-applications`,
        method: "get",
        ...arg,
      }),

      providesTags: ["JobApplications"],
    }),

    getJobApplicationsById: builder.query({
      query: (id) => ({
        url: `/job-applications/${id}`,
        method: "get",
      }),

      providesTags: ["JobApplications"],
    }),

    deleteJobApplications: builder.mutation({
      query: (id) => ({
        url: `/job-applications/delete/${id}`,
        method: "post",
      }),
      invalidatesTags: ["JobApplications"],
    }),
  }),
});

export const {
  useGetJobApplicationsQuery,
  useGetJobApplicationsByIdQuery,
  useDeleteJobApplicationsMutation,
} = jobApplicationsApi;
